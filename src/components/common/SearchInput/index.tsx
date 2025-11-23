

interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {

}

export const SearchInput: React.FC<SearchInputProps> = ({ ...props }) => {
    return (
        <div className="relative">
            <input
                type="text"
                className="h-10 w-80 pr-10 pl-4 rounded-lg border border-slate-300 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 focus:outline-none transition-all duration-200 bg-white text-sm placeholder:text-slate-400"
                placeholder="Search products..."
                {...props}
            />
            <div className="absolute top-2.5 right-3">
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
            </div>
        </div>
    )
}
