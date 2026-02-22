'use client';

import { useState, useEffect, useMemo } from 'react';
import { useTaxCalculator } from './hooks/useTaxCalculator';
import { 
  Receipt, ShoppingCart, Package, Music, Book, PlusCircle, AlertCircle,
  Truck, Coffee, Pill, CheckCircle2, Trash2, Search, Plus, Terminal,
  ExternalLink, Layers, X, Info
} from 'lucide-react';

const PRODUCT_CATALOG = [
  { name: "book", price: 12.49, category: "book" },
  { name: "music CD", price: 14.99, category: "music" },
  { name: "chocolate bar", price: 0.85, category: "food" },
  { name: "imported box of chocolates", price: 10.00, category: "food_imported" },
  { name: "imported bottle of perfume", price: 47.50, category: "perfume_imported" },
  { name: "bottle of perfume", price: 18.99, category: "perfume" },
  { name: "packet of headache pills", price: 9.75, category: "medical" },
  { name: "box of imported chocolates", price: 11.25, category: "food_imported" },
];

export default function SalesTaxesPage() {
  const [input, setInput] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [mounted, setMounted] = useState(false);
  const [showConsole, setShowConsole] = useState(false);
  const [showArchModal, setShowArchModal] = useState(false);
  const [showDocModal, setShowDocModal] = useState(false);

  const { output, logs, loading, error, calculate, setOutput, setLogs } = useTaxCalculator();

  useEffect(() => { setMounted(true); }, []);

  // VALIDAZIONE LATO CLIENT (REGEX RIGOROSA): Impedisce l'accorpamento
  const validation = useMemo(() => {
    const lines = input.split('\n').filter(l => l.trim().length > 0);
    
    // REGEX SENIOR: [Quantità] [Nome (senza ' at ')] at [Prezzo] $ (fine riga obbligatoria)
    const regex = /^\d+\s+((?:(?!\s+at\s+\d).)+)\s+at\s+\d+(\.\d+)?$/i;
    
    const invalidLines = lines.filter(line => !regex.test(line.trim()));
    return {
      isValid: invalidLines.length === 0,
      invalidLines
    };
  }, [input]);

  const filteredCatalog = useMemo(() => {
    if (!searchTerm.trim()) return [];
    return PRODUCT_CATALOG.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [searchTerm]);

  const handleCalculate = async () => { 
    if (validation.isValid) await calculate(input); 
  };

  const addToBasket = (product: typeof PRODUCT_CATALOG[0]) => {
    const newLine = `1 ${product.name} at ${product.price.toFixed(2)}`;
    setInput(prev => prev ? `${prev}\n${newLine}` : newLine);
    setSearchTerm('');
  };

  if (!mounted) return <div className="min-h-screen bg-slate-100" />;

  const getProductIcon = (line: string) => {
    const l = line.toLowerCase();
    if (l.includes('book')) return <Book className="w-4 h-4 text-blue-600" />;
    if (l.includes('music') || l.includes('cd')) return <Music className="w-4 h-4 text-purple-600" />;
    if (l.includes('chocolate') || l.includes('food')) return <Coffee className="w-4 h-4 text-orange-600" />;
    if (l.includes('pill')) return <Pill className="w-4 h-4 text-red-600" />;
    if (l.includes('imported')) return <Truck className="w-4 h-4 text-amber-600" />;
    return <Package className="w-4 h-4 text-slate-500" />;
  };

  return (
    <main className="min-h-screen bg-[#f8fafc] py-12 px-4 sm:px-6 lg:px-8 font-sans transition-all duration-300">
      
      {/* MODAL ARCHITETTURA */}
      {showArchModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[2.5rem] max-w-2xl w-full p-10 shadow-2xl animate-in zoom-in-95 duration-300 text-center">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-indigo-100 rounded-2xl text-indigo-600"><Layers className="w-6 h-6" /></div>
                <h3 className="text-2xl font-black text-slate-900">Clean Architecture Blueprint</h3>
              </div>
              <button onClick={() => setShowArchModal(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X className="w-6 h-6" /></button>
            </div>
            <div className="space-y-6">
              <div className="p-5 bg-slate-50 rounded-2xl border-l-4 border-blue-500 text-left">
                <p className="font-black text-xs text-blue-500 uppercase tracking-widest mb-1">Layer 1: Domain (Core)</p>
                <p className="text-slate-600 text-sm">Contiene la logica pura fiscale (arrotondamento 0.05, strategie tasse). Completamente indipendente da UI o Framework.</p>
              </div>
              <div className="p-5 bg-slate-50 rounded-2xl border-l-4 border-indigo-500 text-left">
                <p className="font-black text-xs text-indigo-500 uppercase tracking-widest mb-1">Layer 2: Application</p>
                <p className="text-slate-600 text-sm">Orchestra i flussi. Utilizza **Regex Source Generators** per processare gli input ad alte prestazioni.</p>
              </div>
              <div className="p-5 bg-slate-50 rounded-2xl border-l-4 border-slate-900 text-left">
                <p className="font-black text-xs text-slate-900 uppercase tracking-widest mb-1">Layer 3: Infrastructure (API/Next.js)</p>
                <p className="text-slate-600 text-sm">Lo scompartimento esterno: espone i servizi tramite Minimal API e fornisce l'interfaccia utente moderna.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DOCUMENTAZIONE */}
      {showDocModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-slate-900 rounded-[2.5rem] max-w-xl w-full p-10 text-white shadow-2xl border border-slate-700">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-500/20 rounded-2xl text-green-400"><Info className="w-6 h-6" /></div>
                <h3 className="text-2xl font-black">Quick Guide</h3>
              </div>
              <button onClick={() => setShowDocModal(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors"><X className="w-6 h-6" /></button>
            </div>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex gap-3"><span className="text-green-400 font-bold">1.</span> Ogni riga deve contenere un solo prodotto con 'at'.</li>
              <li className="flex gap-3"><span className="text-green-400 font-bold">2.</span> NON accorpare più prodotti sulla stessa riga.</li>
              <li className="flex gap-3"><span className="text-green-400 font-bold">3.</span> Usa la barra di ricerca o i template per caricare i dati.</li>
              <li className="flex gap-3"><span className="text-green-400 font-bold">4.</span> Ispeziona il calcolo fiscale aprendo i 'Logs'.</li>
            </ul>
          </div>
        </div>
      )}

      {/* OVERLAY CONSOLE */}
      <div className={`fixed right-0 top-0 h-full w-full max-w-md bg-slate-950 text-indigo-300 shadow-2xl z-40 p-8 transform transition-transform duration-500 border-l border-indigo-900/30 ${showConsole ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <Terminal className="w-5 h-5 text-indigo-400" />
            <h4 className="font-black uppercase tracking-widest text-xs">Logic System Console</h4>
          </div>
          <button onClick={() => setShowConsole(false)} className="p-1 hover:bg-indigo-900/30 rounded-lg"><X className="w-5 h-5" /></button>
        </div>
        <div className="font-mono text-[11px] space-y-3 h-[80%] overflow-y-auto">
          {logs.length > 0 ? logs.map((log, i) => (
            <div key={i} className="flex gap-3 opacity-80 hover:opacity-100 transition-opacity">
              <span className="text-indigo-900 select-none">[{i}]</span>
              <p className={log.includes('[ERROR]') ? 'text-red-400' : log.includes('[CORE]') ? 'text-green-400 font-bold' : ''}>{log}</p>
            </div>
          )) : (
            <div className="flex flex-col items-center justify-center h-full opacity-20 text-center">
              <Terminal className="w-12 h-12 mb-4" />
              <p className="font-bold">SYSTEM IDLE: Run a calculation to view logs</p>
            </div>
          )}
        </div>
        <div className="absolute bottom-10 left-10 flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-indigo-900">
           <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
           Live Trace Active
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
           <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-600 rounded-2xl text-white shadow-xl shadow-indigo-200"><Receipt className="w-6 h-6" /></div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tighter">TaxFlow<span className="text-indigo-600">3000</span></h1>
           </div>
           
           <div className="relative w-full max-w-lg">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-200 rounded-2xl text-sm placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all shadow-sm"
                placeholder="Find a product to add..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {filteredCatalog.length > 0 && (
                <div className="absolute z-10 mt-2 w-full bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden">
                  {filteredCatalog.map((product, i) => (
                    <button key={i} onClick={() => addToBasket(product)} className="w-full flex items-center justify-between px-5 py-3 hover:bg-slate-50 border-b border-slate-50 last:border-none group">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-50 rounded-xl group-hover:bg-white transition-colors">{getProductIcon(product.name)}</div>
                        <span className="text-sm font-bold text-slate-700">{product.name}</span>
                      </div>
                      <Plus className="w-4 h-4 text-indigo-500" />
                    </button>
                  ))}
                </div>
              )}
           </div>

           <button 
             onClick={() => setShowConsole(true)}
             className="flex items-center gap-2 px-5 py-4 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg"
           >
              <Terminal className="w-4 h-4" /> Show Logs
           </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* BASKET SECTION */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900 rounded-[2.5rem] shadow-2xl p-8 border border-slate-800">
              <div className="flex items-center justify-between mb-6">
                <label className="flex items-center gap-3 text-xs font-black text-indigo-400 uppercase tracking-[0.2em]">
                  <ShoppingCart className="w-5 h-5" /> Live Basket
                </label>
                <button onClick={() => { setInput(''); setOutput(''); setLogs([]); }} className="p-2 hover:bg-slate-800 rounded-xl text-slate-500 hover:text-red-400 transition-all"><Trash2 className="w-4 h-4" /></button>
              </div>
              <textarea
                rows={10}
                className={`w-full p-6 bg-slate-950 border-2 rounded-3xl font-mono text-sm text-indigo-50 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all placeholder:text-slate-700 ${!validation.isValid ? 'border-red-500/50' : 'border-slate-800'}`}
                placeholder={"1 book at 12.49\n1 music CD at 14.99"}
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              
              {!validation.isValid && (
                <div className="mt-4 p-4 bg-red-500/10 rounded-2xl border border-red-500/20 text-red-400 text-[10px] font-bold animate-in zoom-in-95">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 inline mr-2" />
                  Ogni riga deve contenere un solo prodotto. Vai a capo dopo ogni prezzo!
                </div>
              )}

              <button
                onClick={handleCalculate}
                disabled={loading || !input.trim() || !validation.isValid}
                className={`mt-6 w-full flex items-center justify-center gap-3 py-5 px-6 rounded-2xl text-base font-black text-white transition-all ${
                  loading || !input.trim() || !validation.isValid ? 'bg-slate-800 text-slate-500' : 'bg-indigo-600 hover:bg-indigo-500 shadow-xl shadow-indigo-600/20 hover:-translate-y-1'
                }`}
              >
                {loading ? <div className="w-6 h-6 border-3 border-white/20 border-t-white rounded-full animate-spin" /> : <><CheckCircle2 className="w-5 h-5" /> Process Order</>}
              </button>
            </div>

            {/* QUICK SCENARIOS */}
            <div className="grid grid-cols-3 gap-3">
                {[1, 2, 3].map((num) => (
                  <button key={num} onClick={async () => {
                    const ex = ["2 book at 12.49\n1 music CD at 14.99\n1 chocolate bar at 0.85", "1 imported box of chocolates at 10.00\n1 imported bottle of perfume at 47.50", "1 imported bottle of perfume at 27.99\n1 bottle of perfume at 18.99\n1 packet of headache pills at 9.75\n3 box of imported chocolates at 11.25"];
                    const selected = ex[num - 1];
                    setInput(selected);
                    await calculate(selected);
                  }} className="py-4 px-2 bg-white border border-slate-200 rounded-2xl text-[10px] font-black text-slate-500 hover:bg-indigo-600 hover:text-white hover:shadow-lg transition-all uppercase">Scenario {num}</button>
                ))}
            </div>
          </div>

          {/* RECEIPT SECTION */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[2.5rem] shadow-xl p-10 border border-slate-50 min-h-[600px] flex flex-col relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-50 rounded-bl-[6rem] -mr-16 -mt-16 transition-all group-hover:bg-indigo-100/30" />
              
              <div className="flex items-center gap-3 text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-10 pb-6 border-b border-slate-50">
                <Receipt className="w-5 h-5 text-indigo-500" /> Fiscal Proof
              </div>
              
              <div className="flex-grow">
                {output ? (
                   <div className="space-y-4 animate-in fade-in slide-in-from-bottom-6 duration-500">
                     {output.split('\n').map((line, idx) => {
                        const isTotal = line.startsWith('Total:') || line.startsWith('Sales Taxes:');
                        if (isTotal) return (
                          <div key={idx} className={`flex justify-between items-center pt-5 border-t-2 border-slate-50 ${line.startsWith('Total:') ? 'text-2xl font-black text-indigo-700' : 'text-sm text-slate-500 font-bold tracking-widest uppercase'}`}>
                            <span>{line.split(':')[0]}</span><span>{line.split(':')[1]}</span>
                          </div>
                        );
                        return (
                          <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-white hover:shadow-md transition-all">
                            <div className="flex items-center gap-4">
                              <div className="p-3 bg-white rounded-xl shadow-sm">{getProductIcon(line)}</div>
                              <span className="text-sm font-bold text-slate-700">{line.split(':')[0]}</span>
                            </div>
                            <span className="text-sm font-black text-slate-900">{line.split(':')[1]}</span>
                          </div>
                        );
                     })}
                   </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center opacity-30 py-20">
                    <Receipt className="w-16 h-16 mb-4 text-slate-300" />
                    <p className="font-bold text-slate-400">Waiting for transaction data...</p>
                  </div>
                )}
              </div>

              {/* FOOTER ACTIONS */}
              <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-50 pt-8">
                 <div className="flex items-center gap-3">
                    <button onClick={() => setShowArchModal(true)} className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all flex items-center gap-2">
                       <Layers className="w-3 h-3" /> Clean Arch
                    </button>
                    <button onClick={() => setShowDocModal(true)} className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-500 transition-colors">
                       <Info className="w-3 h-3" /> View Help
                    </button>
                 </div>
                 <a href="https://github.com/matteo92/SalesTaxes-Enterprise" target="_blank" className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-slate-300 hover:text-slate-900 transition-colors">
                    GitHub <ExternalLink className="w-3 h-3" />
                 </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
