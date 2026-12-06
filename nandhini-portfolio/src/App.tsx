import { useCallback, useState, type ReactNode } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { viewerProfiles, type ProfileId, type Project, type SectionId } from './data/portfolio';
import { SmoothScrollProvider, useScrollLock, useSmoothScroll } from './hooks/smoothScroll';
import { EASE } from './components/fx';
import Intro from './components/Intro';
import ProfileSelect from './components/ProfileSelect';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Journey from './components/Journey';
import Skills from './components/Skills';
import Leadership from './components/Leadership';
import Achievements from './components/Achievements';
import Contact from './components/Contact';

type Stage = 'intro' | 'profiles' | 'home';
const KEY = 'nandhini-portfolio-profile';

function readStored(): ProfileId | null {
  try {
    const v = sessionStorage.getItem(KEY);
    return viewerProfiles.some((p) => p.id === v) ? (v as ProfileId) : null;
  } catch { return null; }
}

export default function App() {
  return (
    <SmoothScrollProvider>
      <Site />
    </SmoothScrollProvider>
  );
}

function Site() {
  const stored = readStored();
  const [stage, setStage] = useState<Stage>(stored ? 'home' : 'intro');
  const [profileId, setProfileId] = useState<ProfileId>(stored ?? 'explorer');
  const [project, setProject] = useState<Project | null>(null);
  const { scrollTo } = useSmoothScroll();
  useScrollLock(stage !== 'home');

  const order = viewerProfiles.find((p) => p.id === profileId)!.order;

  const pick = useCallback((id: ProfileId) => {
    setProfileId(id);
    try { sessionStorage.setItem(KEY, id); } catch { /* storage unavailable */ }
    window.scrollTo(0, 0);
    setStage('home');
  }, []);

  const finishIntro = useCallback(() => setStage('profiles'), []);
  const closeProject = useCallback(() => setProject(null), []);
  const replay = () => { scrollTo(0); setStage('intro'); };

  const sections: Record<SectionId, ReactNode> = {
    projects: <Projects onOpen={setProject} />,
    journey: <Journey />,
    skills: <Skills onOpen={setProject} />,
    leadership: <Leadership />,
    achievements: <Achievements />,
  };

  return (
    <LayoutGroup>
      <AnimatePresence>
        {stage === 'intro' && <Intro key="intro" onDone={finishIntro} />}
        {stage === 'profiles' && <ProfileSelect key="profiles" onPick={pick} />}
      </AnimatePresence>

      {stage === 'home' && (
        <motion.div initial={{ opacity: 0, scale: 1.03, filter: 'blur(10px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 1, ease: EASE }}>
          <Navbar order={order} profileId={profileId} onSwitch={() => setStage('profiles')} />
          <main>
            <Hero key={profileId} />
            {order.map((id) => <div key={id}>{sections[id]}</div>)}
            <Contact onReplay={replay} />
          </main>
        </motion.div>
      )}

      <AnimatePresence>
        {project && <ProjectModal key="project" project={project} onClose={closeProject} onSwitch={setProject} />}
      </AnimatePresence>
    </LayoutGroup>
  );
}
