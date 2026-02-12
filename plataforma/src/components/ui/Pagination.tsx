import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import clsx from 'clsx';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    className?: string;
}

export function Pagination({ currentPage, totalPages, onPageChange, className }: PaginationProps) {
    if (totalPages <= 1) return null;

    const renderPageNumbers = () => {
        const pages = [];
        const maxVisiblePages = 5;

        if (totalPages <= maxVisiblePages) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            // Always show first page
            pages.push(1);

            if (currentPage > 3) {
                pages.push('ellipsis-start');
            }

            // Pages around current
            const start = Math.max(2, currentPage - 1);
            const end = Math.min(totalPages - 1, currentPage + 1);

            for (let i = start; i <= end; i++) {
                if (!pages.includes(i)) {
                    pages.push(i);
                }
            }

            if (currentPage < totalPages - 2) {
                pages.push('ellipsis-end');
            }

            // Always show last page
            if (!pages.includes(totalPages)) {
                pages.push(totalPages);
            }
        }

        return pages.map((page, index) => {
            if (page === 'ellipsis-start' || page === 'ellipsis-end') {
                return (
                    <div key={`ellipsis-${index}`} className="w-10 h-10 flex items-center justify-center">
                        <MoreHorizontal className="w-4 h-4 text-brutal-gray-400" />
                    </div>
                );
            }

            const isPageActive = currentPage === page;

            return (
                <button
                    key={page}
                    onClick={() => onPageChange(page as number)}
                    className={clsx(
                        "w-10 h-10 flex items-center justify-center text-xs font-black transition-all border-2 border-brutal-black",
                        isPageActive
                            ? "bg-purple-600 text-white shadow-[2px_2px_0_var(--color-brutal-black)]"
                            : "bg-white text-brutal-black hover:bg-brutal-gray-50 active:translate-x-0.5 active:translate-y-0.5"
                    )}
                >
                    {page}
                </button>
            );
        });
    };

    return (
        <div className={clsx("flex items-center justify-center gap-2", className)}>
            <button
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
                className={clsx(
                    "h-10 px-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest border-2 border-brutal-black bg-white transition-all",
                    currentPage === 1
                        ? "opacity-50 cursor-not-allowed grayscale"
                        : "hover:bg-brutal-gray-50 active:translate-x-0.5 active:translate-y-0.5 shadow-[4px_4px_0_var(--color-brutal-black)]"
                )}
            >
                <ChevronLeft className="w-4 h-4" />
                Anterior
            </button>

            <div className="flex items-center gap-2 mx-2">
                {renderPageNumbers()}
            </div>

            <button
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
                className={clsx(
                    "h-10 px-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest border-2 border-brutal-black bg-white transition-all",
                    currentPage === totalPages
                        ? "opacity-50 cursor-not-allowed grayscale"
                        : "hover:bg-brutal-gray-50 active:translate-x-0.5 active:translate-y-0.5 shadow-[4px_4px_0_var(--color-brutal-black)]"
                )}
            >
                Próximo
                <ChevronRight className="w-4 h-4" />
            </button>
        </div>
    );
}
