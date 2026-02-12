import { QRCodeSVG } from 'qrcode.react';
import type { Offcut } from './useOffcuts';
import { X, Printer, Scissors } from 'lucide-react';
import { Button } from '../../components/ui/Button';

import { useRef } from 'react';

interface QrOffcutLabelModalProps {
    offcut: Offcut;
    onClose: () => void;
}

export function QrOffcutLabelModal({ offcut, onClose }: QrOffcutLabelModalProps) {
    const printRef = useRef<HTMLDivElement>(null);

    // URL to capture deep linking: /inventory?offcut=ID
    const qrValue = `${window.location.origin}/inventory?offcut=${offcut.id}`;

    const handlePrint = () => {
        const printContent = printRef.current;
        if (!printContent) return;

        const printWindow = window.open('', '', 'width=600,height=600');
        if (!printWindow) return;

        printWindow.document.write(`
            <html>
                <head>
                    <title>Etiqueta Retalho - ${offcut.filmName}</title>
                    <style>
                        @media print {
                            body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; height: 100vh; }
                            .label-container { width: 100mm; height: 60mm; border: 2px solid black; padding: 10px; box-sizing: border-box; display: flex; font-family: sans-serif; position: relative; }
                            .ribbon { position: absolute; top: 0; right: 0; background: black; color: white; padding: 2px 6px; font-size: 8px; font-weight: bold; text-transform: uppercase; }
                            .qr-section { width: 40%; display: flex; justify-content: center; align-items: center; border-right: 2px dashed black; padding-right: 10px; }
                            .info-section { width: 60%; padding-left: 10px; display: flex; flex-direction: column; justify-content: space-between; }
                            .brand { font-size: 10px; font-weight: bold; text-transform: uppercase; margin-bottom: 2px; }
                            .name { font-size: 14px; font-weight: 900; text-transform: uppercase; line-height: 1.1; margin-bottom: 5px; }
                            .meta { font-size: 10px; font-weight: bold; color: #555; }
                            .measures { font-size: 18px; font-weight: 900; margin-top: auto; border: 2px solid black; padding: 4px; text-align: center; }
                            .footer { font-size: 8px; text-transform: uppercase; margin-top: 5px; border-top: 1px solid black; padding-top: 2px; }
                        }
                    </style>
                </head>
                <body>
                    <div class="label-container">
                        <div class="ribbon">RETALHO / SOBRA</div>
                        ${printContent.innerHTML}
                    </div>
                   <script>
                        window.onload = function() { window.print(); window.close(); }
                    </script>
                </body>
            </html>
        `);
        printWindow.document.close();
    };

    return (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-brutal-black/80 backdrop-blur-sm" onClick={onClose} />

            <div className="relative bg-white border-4 border-brutal-black shadow-[12px_12px_0_var(--color-brutal-black)] w-full max-w-lg animate-scale-in overflow-hidden">

                {/* Header */}
                <div className="px-6 py-4 border-b-4 border-brutal-black bg-amber-400 text-brutal-black flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <Scissors className="w-5 h-5 text-brutal-black" />
                        <div>
                            <h2 className="text-xl font-black uppercase tracking-tighter leading-none">Etiqueta de Retalho</h2>
                            <p className="text-[10px] uppercase font-bold text-gray-800 mt-0.5">Gestão de Sobras</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="hover:text-white transition-colors"><X className="w-6 h-6" /></button>
                </div>

                <div className="p-8 bg-brutal-gray-50 flex flex-col items-center">

                    {/* Visual Preview */}
                    <div className="mb-2 text-center">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Pré-visualização (100mm x 60mm)</p>
                    </div>

                    {/* The Label Itself */}
                    <div
                        ref={printRef}
                        className="bg-white border-4 border-dashed border-gray-400 w-[400px] h-[240px] flex shadow-lg overflow-hidden relative"
                    >
                        {/* QR Section */}
                        <div className="w-[160px] bg-white flex flex-col items-center justify-center border-r-4 border-dashed border-brutal-gray-300 p-4">
                            <QRCodeSVG
                                value={qrValue}
                                size={120}
                                level="H"
                                includeMargin={false}
                            />
                            <p className="text-[8px] font-mono mt-2 text-center uppercase">Scan p/ Baixar</p>
                        </div>

                        {/* Info Section */}
                        <div className="flex-1 p-5 flex flex-col justify-between relative">
                            <div className="absolute top-0 right-0 bg-black text-white px-2 py-0.5 text-[10px] uppercase font-black tracking-widest">
                                RETALHO
                            </div>

                            <div className="mt-4">
                                <div className="flex items-center gap-1.5 mb-1">
                                    <span className="text-[9px] font-bold uppercase text-gray-400">Material</span>
                                </div>
                                <h3 className="text-xl font-black uppercase tracking-tight leading-none mb-2 line-clamp-3">
                                    {offcut.filmName}
                                </h3>

                                <p className="text-[10px] font-medium text-gray-500 italic line-clamp-2">
                                    {offcut.notes || '"Sem descrição"'}
                                </p>
                            </div>

                            <div className="mt-auto">
                                <p className="text-[9px] font-bold uppercase text-gray-400 mb-0.5 text-center">Dimensões Úteis</p>
                                <div className="border-4 border-brutal-black p-2 text-center bg-amber-50">
                                    <div className="text-2xl font-black text-brutal-black leading-none tracking-tighter">
                                        {offcut.width}<span className="text-sm">cm</span> <span className="text-gray-400">x</span> {offcut.length}<span className="text-sm">cm</span>
                                    </div>
                                </div>
                                <p className="text-[8px] font-mono text-gray-300 mt-1 uppercase text-right">ID: {offcut.id.substring(4, 10)}</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 w-full flex gap-4">
                        <Button
                            variant="primary"
                            onClick={handlePrint}
                            className="flex-1 h-14 text-base shadow-[6px_6px_0_var(--color-brutal-black)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_var(--color-brutal-black)] bg-amber-400 hover:bg-amber-500 text-brutal-black border-brutal-black"
                        >
                            <Printer className="w-5 h-5 mr-2" /> Imprimir Etiqueta
                        </Button>
                    </div>

                </div>
            </div>
        </div>
    );
}
