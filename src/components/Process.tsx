import { ArrowUpRight, Braces, Database, Workflow } from 'lucide-react';
import { motion } from 'framer-motion';
import Reveal from './Reveal';
import { useCopy } from '../hooks/useCopy';
export default function Process() {
  const { copy } = useCopy();
  const toolsets = [
    {
      icon: Braces,
      number: '01',
      name: copy('THE SURFACE', 'تطوير الواجهات'),
      description: copy(
        'Interfaces with a point of view.',
        'واجهات واضحة وسهلة الاستخدام.',
      ),
      tools: [
        'React',
        'TypeScript',
        'JavaScript',
        'HTML & CSS',
        'Tailwind CSS',
        'Framer Motion',
      ],
    },
    {
      icon: Database,
      number: '02',
      name: copy('THE ENGINE', 'الخوادم والبيانات'),
      description: copy(
        'The logic that makes it happen.',
        'أنظمة مترابطة تخدم احتياجات المشروع.',
      ),
      tools: [
        'Node.js',
        'Express.js',
        'MongoDB',
        'Mongoose',
        'REST APIs',
        'JWT',
      ],
    },
    {
      icon: Workflow,
      number: '03',
      name: copy('THE PROCESS', 'أدوات العمل'),
      description: copy(
        'From a local idea to a live product.',
        'للتطوير والاختبار وإطلاق المشاريع.',
      ),
      tools: ['Git', 'GitHub', 'Postman', 'npm', 'Vite', 'Vercel'],
    },
  ];
  return (
    <section id="process" className="about-section">
      <div className="shell section">
        <Reveal>
          <div className="section-kicker">
            <span className="eyebrow">
              02 / {copy('THE MIND & THE MACHINE', 'نبذة عني')}
            </span>
            <span className="mono">
              {copy('ALWAYS IN THE MAKING', 'خبرة تتطور مع كل مشروع')}
            </span>
          </div>
          <div className="about-intro">
            <h2>
              {copy('CREATIVE', 'أفكار')}
              <br />
              <span className="outlined-heading">
                {copy('MIND.', 'مبتكرة.')}
              </span>
              <br />
              <span className="accent">{copy('SYSTEMS', 'حلول')}</span>
              <br />
              {copy('THINKING.', 'متكاملة.')}
            </h2>
            <div className="about-manifesto">
              <span className="about-symbol" aria-hidden="true">
                ✳
              </span>
              <span className="about-name mono">
                {copy(
                  'AHMED SAMIR · SOFTWARE DEVELOPER',
                  'أحمد سمير · مطور برمجيات',
                )}
              </span>
              <p>
                {copy(
                  'I care about the details you notice. And the architecture you don’t.',
                  'أهتم بكل تفاصيل المشروع، من أول تفاعل مع الواجهة إلى طريقة عمل النظام خلفها.',
                )}
              </p>
              <p className="about-detail">
                {copy(
                  'A useful interface, a well-structured API, a database that makes sense. I connect the pieces to turn ambitious ideas into software people can actually use.',
                  'أبدأ بفهم احتياجات المشروع، ثم أبني الواجهات والخدمات البرمجية وقواعد البيانات لتعمل معًا. هدفي تقديم تجربة سلسة للمستخدم، وكود منظّم يسهل تطويره مع نمو المشروع.',
                )}
              </p>
              <a href="#contact" className="inline-link">
                {copy('Let’s build something', 'لنتحدث عن مشروعك')}
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </Reveal>
        <div className="toolkit-grid">
          {toolsets.map((set, i) => (
            <motion.div
              key={set.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="toolkit-card"
            >
              <div className="toolkit-top">
                <set.icon size={30} strokeWidth={1.4} />
                <bdi dir="ltr" className="mono">
                  /{set.number}
                </bdi>
              </div>
              <h3>{set.name}</h3>
              <p>{set.description}</p>
              <ul>
                {set.tools.map((tool) => (
                  <li key={tool}>
                    <bdi dir="ltr">{tool}</bdi>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
