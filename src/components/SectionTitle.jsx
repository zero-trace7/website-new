export default function SectionTitle({ title, subtitle, center = true, light = false }) {
  return (
    <div className={`mb-12 md:mb-16 ${center ? 'text-center' : ''}`}>
      {center ? (
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className={`h-px w-8 ${light ? 'bg-white/20' : 'bg-primary-200 dark:bg-primary-500/30'}`} />
          <span className={`text-xs font-semibold tracking-[0.2em] uppercase ${light ? 'text-blue-300' : 'text-primary-500 dark:text-primary-400'}`}>
            {subtitle && subtitle.length > 20 ? '' : subtitle}
          </span>
          <div className={`h-px w-8 ${light ? 'bg-white/20' : 'bg-primary-200 dark:bg-primary-500/30'}`} />
        </div>
      ) : (
        subtitle && subtitle.length > 20 && (
          <p className={`text-xs font-semibold tracking-[0.2em] uppercase mb-3 ${light ? 'text-blue-300' : 'text-primary-500 dark:text-primary-400'}`}>{subtitle}</p>
        )
      )}
      <h2 className={`text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight ${light ? 'text-white' : 'text-primary-900 dark:text-body-strong'}`}>
        {title}
      </h2>
      {subtitle && subtitle.length > 20 && center && (
        <p className={`mt-3 text-base md:text-lg max-w-xl mx-auto leading-relaxed ${light ? 'text-blue-200/80' : 'text-body-muted'}`}>
          {subtitle}
        </p>
      )}
      {subtitle && subtitle.length <= 20 && !center && (
        <p className={`mt-3 text-base md:text-lg max-w-xl leading-relaxed ${light ? 'text-blue-200/80' : 'text-body-muted'}`}>
          {subtitle}
        </p>
      )}
      <div className={`mt-4 flex gap-1.5 ${center ? 'justify-center' : ''}`}>
        <div className={`w-8 h-[3px] rounded-full ${light ? 'bg-primary-400' : 'bg-primary-600 dark:bg-primary-500'}`} />
        <div className={`w-3 h-[3px] rounded-full ${light ? 'bg-gold-400' : 'bg-gold-500'}`} />
      </div>
    </div>
  );
}
