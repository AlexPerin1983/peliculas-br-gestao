import { QRCodeSVG } from 'qrcode.react';
import type { Film } from '../films/types';
import { X, Printer, Box, Tag, AlertTriangle } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { useRef } from 'react';

interface QrLabelModalProps {
    film: Film;
    onClose: () => void;
}

export function QrLabelModal({ film, onClose }: QrLabelModalProps) {
    const printRef = useRef<HTMLDivElement>(null);

    // URL to capture deep linking: /inventory?scan=filmId
    const qrValue = `${window.location.origin}/inventory?scan=${film.id}`;

    const handlePrint = () => {
        const printContent = printRef.current;
        if (!printContent) return;

        const printWindow = window.open('', '', 'width=600,height=600');
        if (!printWindow) return;

        printWindow.document.write(`
            <html>
                <head>
                    <title>Etiqueta QR-COLD - ${film.name}</title>
                    <style>
                        @media print {
                            body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; height: 100vh; }
                            .label-container { width: 100mm; height: 60mm; border: 2px solid black; padding: 10px; box-sizing: border-box; display: flex; font-family: sans-serif; }
                            .qr-section { width: 40%; display: flex; justify-content: center; align-items: center; border-right: 2px dashed black; padding-right: 10px; }
                            .info-section { width: 60%; padding-left: 10px; display: flex; flex-direction: column; justify-content: space-between; }
                            .brand { font-size: 10px; font-weight: bold; text-transform: uppercase; margin-bottom: 2px; }
                            .name { font-size: 16px; font-weight: 900; text-transform: uppercase; line-height: 1.1; margin-bottom: 5px; }
                            .meta { font-size: 10px; font-weight: bold; color: #555; }
                            .stock { font-size: 24px; font-weight: 900; margin-top: auto; }
                            .footer { font-size: 8px; text-transform: uppercase; margin-top: 5px; border-top: 1px solid black; padding-top: 2px; }
                        }
                    </style>
                </head>
                <body>
                    <div class="label-container">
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
                <div className="px-6 py-4 border-b-4 border-brutal-black bg-brutal-black text-white flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <Tag className="w-5 h-5 text-brutal-accent" />
                        <div>
                            <h2 className="text-xl font-black uppercase tracking-tighter leading-none">Etiqueta QR-COLD</h2>
                            <p className="text-[10px] uppercase font-bold text-gray-400 mt-0.5">Identificação Digital de Estoque</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="hover:text-brutal-accent transition-colors"><X className="w-6 h-6" /></button>
                </div>

                <div className="p-8 bg-brutal-gray-50 flex flex-col items-center">

                    {/* Visual Preview */}
                    <div className="mb-2 text-center">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Pré-visualização da Etiqueta (100mm x 60mm)</p>
                    </div>

                    {/* The Label Itself (Hidden Logic for Print vs Display) */}
                    <div
                        ref={printRef}
                        className="bg-white  border-4 border-brutal-black w-[400px] h-[240px] flex shadow-lg overflow-hidden relative"
                    >
                        {/* QR Section */}
                        <div className="w-[160px] bg-white flex flex-col items-center justify-center border-r-4 border-dashed border-brutal-gray-300 p-4">
                            <QRCodeSVG
                                value={qrValue}
                                size={120}
                                level="H"
                                includeMargin={false}
                            />
                            <p className="text-[8px] font-mono mt-2 text-center uppercase">Scan p/ Histórico</p>
                        </div>

                        {/* Info Section */}
                        <div className="flex-1 p-5 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center gap-1.5 mb-1">
                                    <Badge variant="neutral" className="text-[8px] px-1 py-0 border-black">{film.brand}</Badge>
                                    <span className="text-[9px] font-bold uppercase text-gray-400">{film.category}</span>
                                </div>
                                <h3 className="text-2xl font-black uppercase tracking-tight leading-none mb-2 line-clamp-3">
                                    {film.name}
                                </h3>

                                <div className="space-y-1">
                                    <div className="text-[10px] font-bold text-gray-600 uppercase flex items-center gap-1">
                                        <Box className="w-3 h-3" /> Largura: {film.width}cm
                                    </div>
                                    <div className="text-[10px] font-bold text-gray-600 uppercase flex items-center gap-1">
                                        <AlertTriangle className="w-3 h-3" /> VLT: {film.visibleLightTransmission}% | IR: {film.irRejection}%
                                    </div>
                                </div>
                            </div>

                            <div className="mt-auto pt-4 border-t-2 border-dashed border-gray-200">
                                <p className="text-[9px] font-bold uppercase text-gray-400 mb-0.5">Saldo Atual</p>
                                <div className="text-4xl font-black text-brutal-black leading-none tracking-tighter">
                                    {film.currentLength}<span className="text-lg text-gray-400 font-bold ml-0.5">m</span>
                                </div>
                                <p className="text-[8px] font-mono text-gray-300 mt-1 uppercase text-right">ID: {film.id}</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 w-full flex gap-4">
                        <Button
                            variant="primary"
                            onClick={handlePrint}
                            className="flex-1 h-14 text-base shadow-[6px_6px_0_var(--color-brutal-black)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_var(--color-brutal-black)]"
                        >
                            <Printer className="w-5 h-5 mr-2" /> Imprimir Etiqueta
                        </Button>
                    </div>

                </div>
            </div>
        </div>
    );
}
