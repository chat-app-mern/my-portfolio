export function SectionCard({ title, description, action, children }) {
    return (
        <div className="bg-[#181818] border border-white/10 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.08] pb-4">
                <div>
                    <h2 className="text-lg sm:text-xl font-bold text-white">
                        {title}
                    </h2>
                    {description && (
                        <p className="text-xs sm:text-sm text-grey mt-1">
                            {description}
                        </p>
                    )}
                </div>
                {action}
            </div>
            {children}
        </div>
    );
}

export function FieldInput({
    label,
    value,
    onChange,
    placeholder = '',
    type = 'text',
    hint,
}) {
    return (
        <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-lightGrey mb-1.5">
                {label}
            </label>
            <input
                type={type}
                value={value ?? ''}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111111] border border-white/15 text-white text-sm placeholder:text-darkGrey focus:border-primary focus:outline-none transition-colors"
            />
            {hint && <p className="text-[11px] text-darkGrey mt-1">{hint}</p>}
        </div>
    );
}

export function FieldTextArea({
    label,
    value,
    onChange,
    rows = 3,
    placeholder = '',
    hint,
}) {
    return (
        <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-lightGrey mb-1.5">
                {label}
            </label>
            <textarea
                rows={rows}
                value={value ?? ''}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111111] border border-white/15 text-white text-sm placeholder:text-darkGrey focus:border-primary focus:outline-none transition-colors resize-y"
            />
            {hint && <p className="text-[11px] text-darkGrey mt-1">{hint}</p>}
        </div>
    );
}

export function CsvListField({ label, items = [], onChange, hint }) {
    return (
        <FieldInput
            label={label}
            value={(items || []).join(', ')}
            onChange={(val) =>
                onChange(
                    val
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                )
            }
            hint={hint || 'Comma-separated values'}
        />
    );
}
