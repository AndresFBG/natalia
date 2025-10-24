import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [currentSlide, setCurrentSlide] = useState(1);
  const [animationRunning, setAnimationRunning] = useState(false);
  const [currentScreen, setCurrentScreen] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(70);
  
  const audioRef = useRef(null);
  const animationIntervalRef = useRef(null);
  const totalSlides = 5;

  const screens = [
    { bg: 'linear-gradient(135deg, #0a4d4d, #1a1a3e)', text: 'Inicio' },
    { bg: 'linear-gradient(135deg, #8338ec, #3a0ca3)', text: 'Mensajes' },
    { bg: 'linear-gradient(135deg, #06ffa5, #00d9ff)', text: 'Cámara' },
    { bg: 'linear-gradient(135deg, #f72585, #b5179e)', text: 'Música' },
    { bg: 'linear-gradient(135deg, #4361ee, #7209b7)', text: 'Navegador' }
  ];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.src = 'audio.mp3';
    audio.volume = volume / 100;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleCanPlay = () => {
      if (duration === 0) {
        setDuration(audio.duration);
      }
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      audio.currentTime = 0;
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [duration, volume]);

  useEffect(() => {
    return () => {
      if (animationIntervalRef.current) {
        clearInterval(animationIntervalRef.current);
      }
    };
  }, []);

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return mins + ':' + (secs < 10 ? '0' : '') + secs;
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleProgressClick = (e) => {
    const audio = audioRef.current;
    if (!audio.src) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audio.currentTime = percent * audio.duration;
  };

  const handleVolumeChange = (e) => {
    const newVolume = e.target.value;
    setVolume(newVolume);
    audioRef.current.volume = newVolume / 100;
  };

  const nextSlide = () => {
    if (currentSlide < totalSlides) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const previousSlide = () => {
    if (currentSlide > 1) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const startAnimation = () => {
    if (animationRunning) return;
    setAnimationRunning(true);

    animationIntervalRef.current = setInterval(() => {
      setCurrentScreen((prev) => (prev + 1) % screens.length);
    }, 2000);
  };

  const pauseAnimation = () => {
    setAnimationRunning(false);
    if (animationIntervalRef.current) {
      clearInterval(animationIntervalRef.current);
    }
  };

  const resetAnimation = () => {
    pauseAnimation();
    setCurrentScreen(0);
  };

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="smartphone-app">
      <nav>
        <ul>
          <li><a onClick={(e) => handleNavClick(e, '#inicio')}>Inicio</a></li>
          <li><a onClick={(e) => handleNavClick(e, '#stopmotion')}>Stop Motion</a></li>
          <li><a onClick={(e) => handleNavClick(e, '#presentacion')}>Presentación</a></li>
          <li><a onClick={(e) => handleNavClick(e, '#audio')}>Audio</a></li>
        </ul>
      </nav>

      <section id="inicio">
        <div className="container intro-section">
          <h1>El Smartphone</h1>
          <h2>Un Objeto Tecnológico que Revolucionó el Mundo</h2>
          
          <div className="content-text">
            <p>El smartphone o teléfono inteligente es uno de los objetos tecnológicos más importantes de nuestra era. Este dispositivo ha transformado completamente la manera en que nos comunicamos, trabajamos, aprendemos y nos entretenemos.</p>
          </div>

          <div className="content-text">
            <p>Un smartphone es mucho más que un simple teléfono. Es un ordenador de bolsillo que integra múltiples funcionalidades: cámara fotográfica, reproductor multimedia, navegador GPS, consola de videojuegos, biblioteca digital y centro de comunicación todo en uno.</p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <h3>📱 Comunicación</h3>
              <p>Llamadas, mensajería instantánea, videollamadas y redes sociales al alcance de tu mano.</p>
            </div>
            <div className="feature-card">
              <h3>📸 Fotografía</h3>
              <p>Cámaras de alta resolución que capturan momentos importantes con calidad profesional.</p>
            </div>
            <div className="feature-card">
              <h3>🌐 Internet</h3>
              <p>Acceso instantáneo a toda la información del mundo desde cualquier lugar.</p>
            </div>
            <div className="feature-card">
              <h3>🎮 Entretenimiento</h3>
              <p>Juegos, música, videos y aplicaciones para el tiempo libre.</p>
            </div>
            <div className="feature-card">
              <h3>💼 Productividad</h3>
              <p>Herramientas para trabajar, estudiar y organizar tu vida diaria.</p>
            </div>
            <div className="feature-card">
              <h3>🗺️ Navegación</h3>
              <p>GPS y mapas que te guían a cualquier destino sin perderte.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="stopmotion">
        <div className="container">
          <h2>Stop Motion: Evolución del Smartphone</h2>
          <div className="stopmotion-container">
            <div className="phone-animation">
              <div className="phone-screen" style={{ background: screens[currentScreen].bg }}>
                <div className="screen-content">
                  {currentScreen === 0 ? (
                    <div className="app-icons">
                      <div className="app-icon">📱</div>
                      <div className="app-icon">📧</div>
                      <div className="app-icon">📸</div>
                      <div className="app-icon">🎵</div>
                      <div className="app-icon">🌐</div>
                      <div className="app-icon">⚙️</div>
                    </div>
                  ) : (
                    <h2 style={{ color: '#00ffff', fontSize: '2rem', textShadow: '0 0 20px rgba(0, 255, 255, 0.8)' }}>
                      {screens[currentScreen].text}
                    </h2>
                  )}
                </div>
              </div>
            </div>
            <div className="animation-controls">
              <button onClick={startAnimation}>▶ Iniciar Animación</button>
              <button onClick={pauseAnimation}>⏸ Pausar</button>
              <button onClick={resetAnimation}>↺ Reiniciar</button>
            </div>
            <p style={{ marginTop: '1rem', color: '#666' }}>Esta animación muestra la interfaz interactiva de un smartphone moderno</p>
          </div>
        </div>
      </section>

      <section id="presentacion">
        <div className="container">
          <h2>Presentación: Historia y Características</h2>
          <div className="presentation">
            <div className={`slide ${currentSlide === 1 ? 'active' : ''}`}>
              <h3>Historia del Smartphone</h3>
              <p className="content-text">El primer smartphone fue el IBM Simon, lanzado en 1994. Este dispositivo revolucionario combinaba un teléfono móvil con funciones de PDA (asistente digital personal).</p>
              <p className="content-text">Sin embargo, el verdadero boom de los smartphones llegó en 2007 con el lanzamiento del iPhone de Apple, que introdujo la pantalla táctil capacitiva y una interfaz intuitiva que cambió para siempre la industria.</p>
              <p className="content-text">Desde entonces, el mercado ha crecido exponencialmente, con millones de modelos y marcas compitiendo por ofrecer la mejor tecnología.</p>
            </div>

            <div className={`slide ${currentSlide === 2 ? 'active' : ''}`}>
              <h3>Componentes Principales</h3>
              <p className="content-text"><strong>Procesador:</strong> El cerebro del dispositivo, responsable de ejecutar todas las aplicaciones y procesos.</p>
              <p className="content-text"><strong>Pantalla táctil:</strong> Interfaz principal de interacción, generalmente LCD, OLED o AMOLED.</p>
              <p className="content-text"><strong>Memoria RAM:</strong> Permite la multitarea y el funcionamiento fluido de aplicaciones.</p>
              <p className="content-text"><strong>Almacenamiento:</strong> Guarda el sistema operativo, aplicaciones y archivos personales.</p>
              <p className="content-text"><strong>Cámaras:</strong> Frontal y trasera, con múltiples lentes y sensores avanzados.</p>
              <p className="content-text"><strong>Batería:</strong> Fuente de energía, generalmente de ión-litio recargable.</p>
            </div>

            <div className={`slide ${currentSlide === 3 ? 'active' : ''}`}>
              <h3>Sistemas Operativos</h3>
              <p className="content-text"><strong>Android:</strong> Desarrollado por Google, es el sistema operativo más utilizado en el mundo. Es de código abierto y ofrece gran personalización.</p>
              <p className="content-text"><strong>iOS:</strong> Sistema exclusivo de Apple para sus iPhone. Conocido por su estabilidad, seguridad y ecosistema integrado.</p>
              <p className="content-text">Ambos sistemas ofrecen millones de aplicaciones disponibles en sus respectivas tiendas: Google Play Store y App Store.</p>
            </div>

            <div className={`slide ${currentSlide === 4 ? 'active' : ''}`}>
              <h3>Impacto Social</h3>
              <p className="content-text">Los smartphones han democratizado el acceso a la información y la comunicación, conectando a miles de millones de personas en todo el mundo.</p>
              <p className="content-text">Han transformado industrias enteras: desde el comercio electrónico hasta la educación en línea, pasando por el entretenimiento digital y el trabajo remoto.</p>
              <p className="content-text">También han generado nuevos desafíos: adicción digital, privacidad de datos y brecha digital entre diferentes sectores de la población.</p>
            </div>

            <div className={`slide ${currentSlide === 5 ? 'active' : ''}`}>
              <h3>El Futuro del Smartphone</h3>
              <p className="content-text">La tecnología continúa avanzando: pantallas plegables, conectividad 5G, inteligencia artificial integrada y realidad aumentada son solo algunas de las innovaciones actuales.</p>
              <p className="content-text">Se espera que los smartphones evolucionen hacia dispositivos aún más integrados con nuestra vida diaria, con mayor énfasis en la salud, la sostenibilidad y la interacción natural.</p>
              <p className="content-text">El smartphone seguirá siendo una herramienta esencial en la vida moderna, adaptándose constantemente a las necesidades cambiantes de la sociedad.</p>
            </div>
          </div>

          <div className="slide-controls">
            <button onClick={previousSlide} disabled={currentSlide === 1}>← Anterior</button>
            <button onClick={nextSlide} disabled={currentSlide === totalSlides}>Siguiente →</button>
          </div>
          <div className="slide-indicator">Diapositiva {currentSlide} de {totalSlides}</div>
        </div>
      </section>

      <section id="audio">
        <div className="container">
          <h2>Explicación en Audio</h2>
          <div className="audio-container">
            <div className="audio-player-wrapper">
              <h3>🎙️ Reproductor de Audio</h3>
              
              <div className="custom-audio-player">
                <div className="audio-controls">
                  <button className="play-btn" onClick={togglePlay}>
                    {isPlaying ? '⏸' : '▶'}
                  </button>
                  <span className="time-display">
                    <span>{formatTime(currentTime)}</span> / <span>{formatTime(duration)}</span>
                  </span>
                </div>
                
                <div className="progress-container" onClick={handleProgressClick}>
                  <div className="progress-bar" style={{ width: `${progress}%` }}></div>
                </div>
                
                <div className="volume-control">
                  <span>🔊</span>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={volume}
                    onChange={handleVolumeChange}
                  />
                </div>
              </div>

              <div className="audio-instructions">
                <p><strong>Explicación del Smartphone</strong></p>
                <p>Escucha la explicación completa sobre el smartphone, sus características, historia y impacto en nuestra sociedad.</p>
                <p>Usa los controles del reproductor para play/pause, ajustar el volumen y navegar por el audio.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <p>&copy; 2025 - Proyecto Objeto Tecnológico: El Smartphone</p>
        <p>Una exploración interactiva de la tecnología que cambió el mundo</p>
      </footer>

      <audio ref={audioRef} style={{ display: 'none' }} />
    </div>
  );
}

export default App;