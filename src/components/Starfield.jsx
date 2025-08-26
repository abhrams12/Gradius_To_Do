import { useCallback } from 'react';
import Particles from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';

const Starfield = () => {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const particlesConfig = {
    background: {
      color: {
        value: '#000011',
      },
    },
    fpsLimit: 120,
    interactivity: {
      events: {
        onClick: {
          enable: false,
        },
        onHover: {
          enable: false,
        },
        resize: true,
      },
    },
    particles: {
      color: {
        value: ['#ffffff', '#00ffff', '#ff00ff', '#ffff00'],
      },
      links: {
        enable: false,
      },
      move: {
        direction: 'left',
        enable: true,
        outModes: {
          default: 'out',
        },
        random: false,
        speed: { min: 0.5, max: 2 },
        straight: true,
      },
      number: {
        density: {
          enable: true,
          area: 800,
        },
        value: 150,
      },
      opacity: {
        value: { min: 0.3, max: 1 },
      },
      shape: {
        type: 'circle',
      },
      size: {
        value: { min: 0.5, max: 2 },
      },
    },
    detectRetina: true,
  };

  // Additional layer for distant stars
  const distantStarsConfig = {
    ...particlesConfig,
    particles: {
      ...particlesConfig.particles,
      color: {
        value: '#444466',
      },
      move: {
        ...particlesConfig.particles.move,
        speed: { min: 0.1, max: 0.5 },
      },
      number: {
        density: {
          enable: true,
          area: 1200,
        },
        value: 80,
      },
      opacity: {
        value: { min: 0.1, max: 0.4 },
      },
      size: {
        value: { min: 0.2, max: 1 },
      },
    },
  };

  return (
    <div className="fixed inset-0 z-0">
      {/* Distant stars layer */}
      <Particles
        id="distant-stars"
        init={particlesInit}
        options={distantStarsConfig}
        className="absolute inset-0"
      />
      {/* Main stars layer */}
      <Particles
        id="main-stars"
        init={particlesInit}
        options={particlesConfig}
        className="absolute inset-0"
      />
      {/* Nebula gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-transparent to-blue-900/20 pointer-events-none" />
    </div>
  );
};

export default Starfield;
