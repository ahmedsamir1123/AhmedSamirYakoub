import { useCopy } from '../hooks/useCopy';
export default function Stats() {
  const { copy } = useCopy();
  const skills = [
    'React',
    'TypeScript',
    'Node.js',
    'Express.js',
    'MongoDB',
    'REST APIs',
    'Git',
  ];
  return (
    <div
      className="skills-ribbon"
      aria-label={copy('Development toolkit', 'أدوات التطوير')}
    >
      <div className="ribbon-track">
        {[0, 1].map((group) => (
          <div
            key={group}
            className="ribbon-group"
            aria-hidden={group === 1 || undefined}
          >
            {skills.map((skill) => (
              <span key={skill}>
                {skill}
                <i aria-hidden="true">✳</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
