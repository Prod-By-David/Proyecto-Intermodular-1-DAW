import { useState, useEffect, useRef } from "react";
import { base44 } from "@/api/base44Client";
import { Link, useNavigate } from "react-router-dom";
import { Search, ArrowLeft, Pencil, Trash2, X, Check, Download, ChevronUp, ChevronDown, ChevronsUpDown, Users, TrendingUp, Dumbbell, FileText, Filter, Clock } from "lucide-react";
import { exportToPDF } from "@/lib/exportPDF";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import useModalA11y from "@/hooks/useModalA11y";
import useSEO from "@/hooks/useSEO";
import { toast } from "@/components/ui/use-toast";
import { LIMITS, cleanText, csvSafe } from "@/lib/validation";

const notifyError = (title) =>
  toast({ variant: "destructive", title, description: "Inténtalo de nuevo en unos segundos." });

const ACTIVITY_LABELS = {
  funcional: "Funcional",
};

const ACTIVITY_COLORS = {
  funcional: "bg-primary/15 text-primary border-primary/30",
};

const ESTADO_LABELS = {
  pendiente: "Pendiente",
  confirmado: "Confirmado",
  pagado: "Pagado",
  lista_espera: "Lista de espera",
};

const ESTADO_COLORS = {
  pendiente: "bg-yellow-500/15 text-yellow-300 border-yellow-400/30",
  confirmado: "bg-blue-500/15 text-blue-300 border-blue-400/30",
  pagado: "bg-green-500/15 text-green-300 border-green-400/30",
  lista_espera: "bg-orange-500/15 text-orange-300 border-orange-400/30",
};

function formatDate(dateStr) {
  if (!dateStr) return "—";
  try {
    return format(new Date(dateStr), "dd MMM yyyy", { locale: es });
  } catch {
    return "—";
  }
}

function exportToCSV(data, filename) {
  const headers = ["Nombre", "Apellidos", "Teléfono", "Actividad", "Mensaje", "Fecha inscripción"];
  const rows = data.map((r) => [
    r.nombre || "",
    r.apellidos || "",
    r.telefono || "",
    ACTIVITY_LABELS[r.actividad] || r.actividad || "",
    r.mensaje || "",
    formatDate(r.created_date),
  ]);
  const csvContent = [headers, ...rows]
    // csvSafe neutraliza fórmulas (=, +, -, @): los datos vienen de un formulario público.
    .map((row) => row.map((cell) => `"${csvSafe(cell).replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function StatusBadge({ row, onRefresh }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const estado = row.estado || "pendiente";

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const handleKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const handleChange = async (newEstado) => {
    try {
      await base44.entities.Inscription.update(row.id, { estado: newEstado });
      setOpen(false);
      onRefresh();
    } catch {
      notifyError("No se pudo cambiar el estado");
    }
  };

  return (
    <div ref={ref} className="relative inline-block">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`font-rajdhani text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full border transition-all hover:opacity-80 ${ESTADO_COLORS[estado] || ESTADO_COLORS.pendiente}`}
      >
        {ESTADO_LABELS[estado] || estado} ▾
      </button>
      {open && (
        <div className="absolute z-50 top-full mt-1 left-0 bg-[#0d0d0d] border border-primary/30 rounded-lg shadow-xl min-w-[120px] overflow-hidden">
          {Object.entries(ESTADO_LABELS).map(([val, label]) => (
            <button
              key={val}
              onClick={() => handleChange(val)}
              className={`w-full text-left px-3 py-2 font-rajdhani text-xs tracking-wide transition-colors hover:bg-primary/10 ${val === estado ? "text-primary" : "text-primary/60"}`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function SortIcon({ column, sortConfig }) {
  if (sortConfig.key !== column) return <ChevronsUpDown className="h-3 w-3 opacity-40" />;
  return sortConfig.dir === "asc"
    ? <ChevronUp className="h-3 w-3" />
    : <ChevronDown className="h-3 w-3" />;
}

function EditModal({ row, onSave, onClose }) {
  const modalRef = useModalA11y(onClose);
  const [form, setForm] = useState({ nombre: row.nombre || "", apellidos: row.apellidos || "", telefono: row.telefono || "" });

  const handleSave = async () => {
    const clean = {
      nombre: cleanText(form.nombre, LIMITS.nombre),
      apellidos: cleanText(form.apellidos, LIMITS.apellidos),
      telefono: cleanText(form.telefono, LIMITS.telefono),
    };
    if (clean.nombre.length < 2 || clean.apellidos.length < 2) {
      notifyError("Revisa el nombre y los apellidos");
      return;
    }
    try {
      await base44.entities.Inscription.update(row.id, clean);
      onSave();
    } catch {
      notifyError("No se pudo guardar el cambio");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
      <div ref={modalRef} role="dialog" aria-modal="true" aria-labelledby="edit-modal-title" className="bg-[#0d0d0d] border border-primary/30 rounded-xl w-full max-w-md p-6 shadow-[0_0_60px_rgba(204,253,50,0.08)]">
        <div className="flex items-center justify-between mb-6">
          <h3 id="edit-modal-title" className="font-bebas text-xl tracking-[3px] text-primary">Editar Cliente</h3>
          <button onClick={onClose} aria-label="Cerrar" className="text-primary/40 hover:text-primary transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex flex-col gap-3">
          {["nombre", "apellidos", "telefono"].map((field) => (
            <div key={field}>
              <label htmlFor={`edit-${field}`} className="font-rajdhani text-xs tracking-[2px] uppercase text-primary/50 block mb-1">{field}</label>
              <input
                id={`edit-${field}`}
                maxLength={LIMITS[field]}
                value={form[field]}
                onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
                className="w-full px-4 py-3 bg-black border border-primary/30 text-primary placeholder:text-primary/30 text-sm focus:border-primary outline-none transition-all rounded-lg font-rajdhani"
              />
            </div>
          ))}
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 px-4 py-3 border border-primary/30 text-primary/60 font-rajdhani text-sm tracking-wider hover:border-primary/60 transition-all rounded-lg">
            Cancelar
          </button>
          <button onClick={handleSave} className="flex-1 px-4 py-3 bg-primary text-black font-bebas tracking-[2px] text-sm hover:bg-accent transition-all rounded-lg flex items-center justify-center gap-2">
            <Check className="h-4 w-4" /> Guardar
          </button>
        </div>
      </div>
    </div>
  );
}

function InscriptionTable({ title, data, csvFilename, pdfFilename, onRefresh }) {
  const [editRow, setEditRow] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: "created_date", dir: "desc" });
  const [filterEstado, setFilterEstado] = useState("todos");

  const handleDelete = async (id) => {
    if (!confirm("¿Eliminar este registro?")) return;
    const row = data.find((r) => r.id === id);
    try {
      await base44.entities.Inscription.delete(id);
    } catch {
      notifyError("No se pudo eliminar el registro");
      return;
    }
    // Auto-promote: si se libera una plaza, el primero de la lista de espera entra
    if (row && row.estado !== "lista_espera") {
      try {
        const waitlist = await base44.entities.Inscription.filter({ estado: "lista_espera" }, "created_date", 1);
        if (waitlist.length > 0) {
          await base44.entities.Inscription.update(waitlist[0].id, { estado: "pendiente" });
        }
      } catch {
        /* la promoción es automática pero no crítica: se puede hacer a mano */
      }
    }
    onRefresh();
  };

  const toggleSort = (key) => {
    setSortConfig((prev) =>
      prev.key === key ? { key, dir: prev.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" }
    );
  };

  const filtered = filterEstado === "todos" ? data : data.filter((r) => (r.estado || "pendiente") === filterEstado);

  const sorted = [...filtered].sort((a, b) => {
    const valA = a[sortConfig.key] || "";
    const valB = b[sortConfig.key] || "";
    const cmp = valA.localeCompare(valB, "es", { sensitivity: "base" });
    return sortConfig.dir === "asc" ? cmp : -cmp;
  });

  if (!data || data.length === 0) {
    return (
      <div className="mb-14">
        <div className="flex items-center gap-3 mb-5">
          <div className="h-px flex-1 bg-primary/10" />
          <h2 className="font-bebas text-xl tracking-[4px] text-primary">{title}</h2>
          <span className="font-rajdhani text-xs text-primary/40 bg-primary/5 border border-primary/20 px-2 py-0.5 rounded-full">0</span>
          <div className="h-px flex-1 bg-primary/10" />
        </div>
        <p className="text-primary/30 text-sm font-rajdhani text-center py-8">Sin inscritos en esta actividad.</p>
      </div>
    );
  }

  const thClass = "py-3 px-4 text-left text-[10px] uppercase tracking-[2px] text-primary font-rajdhani font-bold border-b border-primary/40 cursor-pointer select-none hover:bg-primary/5 transition-colors";

  return (
    <div className="mb-14">
      {editRow && (
        <EditModal row={editRow} onSave={() => { setEditRow(null); onRefresh(); }} onClose={() => setEditRow(null)} />
      )}
      <div className="flex flex-wrap items-center gap-3 mb-3">
        <div className="h-px flex-1 bg-primary/10" />
        <h2 className="font-bebas text-xl tracking-[4px] text-primary">{title}</h2>
        <span className="font-rajdhani text-xs text-primary bg-primary/10 border border-primary/30 px-2 py-0.5 rounded-full">{data.length}</span>
        <div className="h-px flex-1 bg-primary/10" />
        <button
          onClick={() => exportToCSV(sorted, csvFilename)}
          className="flex items-center gap-1.5 px-3 py-1.5 border border-primary/30 text-primary font-rajdhani text-xs tracking-wider hover:bg-primary/10 transition-all rounded-lg"
          title="Exportar CSV"
        >
          <Download className="h-3.5 w-3.5" /> CSV
        </button>
        <button
          onClick={() => exportToPDF(sorted, title, pdfFilename)}
          className="flex items-center gap-1.5 px-3 py-1.5 border border-primary/30 text-primary font-rajdhani text-xs tracking-wider hover:bg-primary/10 transition-all rounded-lg"
          title="Exportar PDF"
        >
          <FileText className="h-3.5 w-3.5" /> PDF
        </button>
      </div>

      {/* Estado filters */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <Filter className="h-3.5 w-3.5 text-primary/40" />
        {["todos", "pendiente", "confirmado", "pagado", "lista_espera"].map((val) => (
          <button
            key={val}
            onClick={() => setFilterEstado(val)}
            className={`font-rajdhani text-[11px] tracking-wider px-3 py-1 rounded-full border transition-all ${
              filterEstado === val
                ? "bg-primary text-black border-primary"
                : "border-primary/30 text-primary/60 hover:border-primary/60 hover:text-primary"
            }`}
          >
            {val === "todos" ? "Todos" : ESTADO_LABELS[val]}
            {val !== "todos" && (
              <span className="ml-1 opacity-70">({data.filter((r) => (r.estado || "pendiente") === val).length})</span>
            )}
          </button>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden md:block rounded-xl border border-primary/40 overflow-hidden">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-primary/10">
              <th className={thClass} onClick={() => toggleSort("nombre")}>
                <span className="flex items-center gap-1">Nombre <SortIcon column="nombre" sortConfig={sortConfig} /></span>
              </th>
              <th className={thClass} onClick={() => toggleSort("apellidos")}>
                <span className="flex items-center gap-1">Apellidos <SortIcon column="apellidos" sortConfig={sortConfig} /></span>
              </th>
              <th className="py-3 px-4 text-left text-[10px] uppercase tracking-[2px] text-primary font-rajdhani font-bold border-b border-primary/40">Teléfono</th>
              <th className="py-3 px-4 text-left text-[10px] uppercase tracking-[2px] text-primary font-rajdhani font-bold border-b border-primary/40">Estado</th>
              <th className="py-3 px-4 text-left text-[10px] uppercase tracking-[2px] text-primary font-rajdhani font-bold border-b border-primary/40">Mensaje</th>
              <th className={thClass} onClick={() => toggleSort("created_date")}>
                <span className="flex items-center gap-1">Fecha <SortIcon column="created_date" sortConfig={sortConfig} /></span>
              </th>
              <th className="py-3 px-4 text-right text-[10px] uppercase tracking-[2px] text-primary font-rajdhani font-bold border-b border-primary/40">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((row, i) => (
              <tr key={row.id} className={`group transition-colors hover:bg-primary/10 ${i % 2 === 0 ? "bg-black/30" : "bg-transparent"}`}>
                <td className="py-3.5 px-4 font-rajdhani text-sm text-primary border-b border-primary/20">{row.nombre}</td>
                <td className="py-3.5 px-4 font-rajdhani text-sm text-primary border-b border-primary/20">{row.apellidos}</td>
                <td className="py-3.5 px-4 font-rajdhani text-sm text-primary border-b border-primary/20">{row.telefono}</td>
                <td className="py-3.5 px-4 border-b border-primary/20">
                  <StatusBadge row={row} onRefresh={onRefresh} />
                </td>
                <td className="py-3.5 px-4 font-rajdhani text-xs text-primary/60 border-b border-primary/20 max-w-[200px] truncate" title={row.mensaje}>{row.mensaje || "—"}</td>
                <td className="py-3.5 px-4 font-rajdhani text-xs text-primary/70 border-b border-primary/20 whitespace-nowrap">{formatDate(row.created_date)}</td>
                <td className="py-3.5 px-4 border-b border-primary/20">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => setEditRow(row)} className="p-1.5 rounded-md text-primary hover:text-black hover:bg-primary transition-all" title="Editar">
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button onClick={() => handleDelete(row.id)} className="p-1.5 rounded-md text-primary hover:text-black hover:bg-red-400 transition-all" title="Eliminar">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-2">
        {sorted.map((row) => (
          <div key={row.id} className="border border-primary/40 rounded-xl p-4 bg-black/20">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <p className="font-rajdhani text-sm text-primary font-bold">{row.nombre} {row.apellidos}</p>
                <p className="font-rajdhani text-xs text-primary/70 mt-0.5">{row.telefono}</p>
                <p className="font-rajdhani text-xs text-primary/40 mt-0.5">{formatDate(row.created_date)}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className={`font-rajdhani text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full border ${ACTIVITY_COLORS[row.actividad] || "bg-primary/10 text-primary border-primary/30"}`}>
                  {ACTIVITY_LABELS[row.actividad] || row.actividad}
                </span>
                <StatusBadge row={row} onRefresh={onRefresh} />
                <div className="flex gap-1.5">
                  <button onClick={() => setEditRow(row)} className="p-2 rounded-lg text-primary hover:text-black hover:bg-primary transition-all">
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button onClick={() => handleDelete(row.id)} className="p-2 rounded-lg text-primary hover:text-black hover:bg-red-400 transition-all">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Admin() {
  const [search, setSearch] = useState("");
  const [inscriptions, setInscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const navigate = useNavigate();
  useSEO({ title: "Panel de administración", noindex: true });

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await base44.entities.Inscription.list("-created_date", 500);
      setInscriptions(data);
    } catch {
      setInscriptions([]);
      notifyError("No se pudieron cargar las inscripciones");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const user = await base44.auth.me();
        if (!active) return;
        if (user?.role !== "admin") {
          navigate("/acceso", { replace: true });
          return;
        }
        setAuthorized(true);
        await fetchData();
      } catch {
        if (active) navigate("/acceso", { replace: true });
      }
    })();

    return () => {
      active = false;
    };
  }, [navigate]);

  const filtered = inscriptions.filter((item) => {
    if (!search.trim()) return true;
    const term = search.toLowerCase();
    return item.nombre?.toLowerCase().includes(term) || item.apellidos?.toLowerCase().includes(term);
  });

  const funcional = filtered.filter((i) => i.actividad === "funcional");

  const handleLogout = () => {
    base44.auth.logout("/");
  };

  const handleExportAll = () => {
    exportToCSV(filtered, `owov_inscritos_${format(new Date(), "yyyyMMdd")}.csv`);
  };

  const handleExportAllPDF = () => {
    exportToPDF(filtered, "Todos los Inscritos", `owov_inscritos_${format(new Date(), "yyyyMMdd")}.pdf`);
  };

  // Hasta confirmar el rol de administrador no se pinta nada del panel.
  // (La protección real de los datos la aplican las reglas RLS del servidor.)
  if (!authorized) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center" role="status" aria-live="polite">
        <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        <span className="sr-only">Comprobando permisos</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background dot-pattern">
      <div className="max-w-[1100px] mx-auto py-16 px-5 md:px-10">
        <div className="flex items-center justify-between mb-10">
          <Link to="/" className="text-primary hover:text-accent transition-colors inline-flex items-center gap-2 text-sm no-underline font-rajdhani tracking-wider">
            <ArrowLeft className="h-4 w-4" /> Volver al sitio
          </Link>
          <button onClick={handleLogout} className="font-rajdhani text-xs tracking-[2px] uppercase text-primary hover:text-accent transition-colors">
            Cerrar sesión
          </button>
        </div>

        <div className="text-center mb-12">
          <h1 className="font-bebas text-3xl md:text-5xl tracking-[6px] text-primary mb-2">Panel de Administración</h1>
          <div className="h-px w-24 bg-primary/30 mx-auto mt-4" />
        </div>

        {/* Stats cards */}
        {!loading && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
            {/* Plazas ocupadas */}
            <div className="col-span-2 md:col-span-1 bg-primary/10 border border-primary/40 rounded-2xl p-5 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-primary/60">
                <Users className="h-4 w-4" />
                <span className="font-rajdhani text-xs tracking-[2px] uppercase">Plazas ocupadas</span>
              </div>
              <p className="font-bebas text-5xl text-primary leading-none">
                {inscriptions.filter(i => i.estado !== "lista_espera").length}<span className="text-2xl text-primary/40">/300</span>
              </p>
            </div>
            {/* Lista de espera */}
            <div className="bg-orange-500/10 border border-orange-400/30 rounded-2xl p-5 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-orange-300/80">
                <Clock className="h-4 w-4" />
                <span className="font-rajdhani text-xs tracking-[2px] uppercase">Lista de espera</span>
              </div>
              <p className="font-bebas text-4xl text-orange-300 leading-none">{inscriptions.filter(i => i.estado === "lista_espera").length}</p>
            </div>
            {/* Ingresos */}
            <div className="col-span-2 md:col-span-1 bg-primary/5 border border-primary/30 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-2 text-primary/60">
                <TrendingUp className="h-4 w-4" />
                <span className="font-rajdhani text-xs tracking-[2px] uppercase">Ingresos mensuales</span>
              </div>
              <p className="font-bebas text-4xl md:text-5xl text-primary leading-none">
                {(inscriptions.filter(i => i.estado !== "lista_espera").length * 40).toLocaleString("es-ES")} €
              </p>
            </div>
          </div>
        )}

        {/* Search + export all */}
        <div className="mb-12 max-w-lg mx-auto flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/30 pointer-events-none" />
            <input
              type="text"
              placeholder="Buscar por nombre o apellidos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 bg-black/40 border border-primary/20 text-primary placeholder:text-primary/30 text-sm focus:border-primary/60 outline-none transition-all rounded-xl font-rajdhani tracking-wide"
            />
          </div>
          <button
            onClick={handleExportAll}
            className="flex items-center gap-2 px-4 py-3.5 border border-primary/30 text-primary font-rajdhani text-sm tracking-wider hover:bg-primary/10 transition-all rounded-xl whitespace-nowrap"
            title="Exportar todo a CSV"
          >
            <Download className="h-4 w-4" /> CSV
          </button>
          <button
            onClick={handleExportAllPDF}
            className="flex items-center gap-2 px-4 py-3.5 border border-primary/30 text-primary font-rajdhani text-sm tracking-wider hover:bg-primary/10 transition-all rounded-xl whitespace-nowrap"
            title="Exportar todo a PDF"
          >
            <FileText className="h-4 w-4" /> PDF
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
          </div>
        ) : (
          <>
            <InscriptionTable title="Inscritos Funcional" data={funcional} csvFilename="owov_funcional.csv" pdfFilename="owov_funcional.pdf" onRefresh={fetchData} />
          </>
        )}
      </div>
    </div>
  );
}