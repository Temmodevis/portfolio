import { cn } from '@/lib/utils';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { skillsConfig } from '@/config';

export function Skills() {
  if (!skillsConfig.heading && skillsConfig.categories.length === 0) return null;

  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.3 });
  const { ref: skillsRef, isVisible: skillsVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="skills" className="w-full py-24 lg:py-32 bg-exvia-subtle/30">
      <div className="container-large px-6 lg:px-12">
        {/* Header */}
        <div ref={headerRef} className="max-w-3xl mb-16">
          {skillsConfig.label && (
            <div
              className={cn(
                'transition-all duration-800 ease-out-quart',
                headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              )}
            >
              <span className="text-xs font-geist-mono uppercase tracking-widest text-exvia-black/50">
                {skillsConfig.label}
              </span>
            </div>
          )}

          {skillsConfig.heading && (
            <h2
              className={cn(
                'text-h2 font-semibold text-exvia-black mt-4 transition-all duration-800 ease-out-quart',
                headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: '100ms' }}
            >
              {skillsConfig.heading}
            </h2>
          )}

          {skillsConfig.description && (
            <p
              className={cn(
                'text-base text-exvia-black/60 mt-4 leading-relaxed transition-all duration-800 ease-out-quart',
                headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: '200ms' }}
            >
              {skillsConfig.description}
            </p>
          )}
        </div>

        {/* Skills Grid */}
        {skillsConfig.categories.length > 0 && (
          <div
            ref={skillsRef}
            className={cn(
              'grid md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-800 ease-out-quart',
              skillsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            {skillsConfig.categories.map((category, catIndex) => (
              <div
                key={category.category}
                className="bg-white rounded-2xl p-6 lg:p-8 border border-exvia-border shadow-sm hover:shadow-md transition-shadow duration-300"
                style={{ transitionDelay: `${catIndex * 100}ms` }}
              >
                <h3 className="text-lg font-semibold text-exvia-black mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 bg-exvia-blue rounded-full"></span>
                  {category.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 bg-exvia-subtle/50 text-exvia-black/80 text-sm rounded-lg border border-exvia-border/50 hover:bg-exvia-black hover:text-white hover:border-exvia-black transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tech Stack Summary */}
        <div
          className={cn(
            'mt-16 p-8 bg-exvia-black rounded-2xl text-white transition-all duration-800 ease-out-quart',
            skillsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
          style={{ transitionDelay: '400ms' }}
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-exvia-blue mb-2">40+</div>
              <div className="text-sm text-white/60">Technologies Mastered</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-exvia-blue mb-2">6</div>
              <div className="text-sm text-white/60">Core Categories</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-exvia-blue mb-2">Full</div>
              <div className="text-sm text-white/60">Stack Coverage</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
