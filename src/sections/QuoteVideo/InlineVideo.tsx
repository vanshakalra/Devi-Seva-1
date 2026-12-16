import { useEffect, useRef, useState } from 'react';
import playIcon from '../../assets/icons/play.svg';
import pauseIcon from '../../assets/icons/pause.svg';

type Props = {
  poster: string;
  /** Video file. Leave empty to use the placeholder (poster with a simulated playback state). */
  src?: string;
  subtitle: string[];
  /** CSS object-position for the poster / video (portrait crop on mobile) */
  focus?: string;
  active: boolean;
};

/*
  Behaviour (from the design notes):
  - Autoplays muted with the subtitles visible.
  - Tap or click replays it from the beginning with audio.
  - Tap again pauses.
*/
export default function InlineVideo({ poster, src, subtitle, focus = '50% 50%', active }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [withSound, setWithSound] = useState(false);
  const [paused, setPaused] = useState(false);
  const [showControl, setShowControl] = useState(true);
  const hideTimer = useRef<number>();

  // Autoplay (muted) when the section comes into view
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !active || withSound) return;
    v.muted = true;
    void v.play().catch(() => {});
  }, [active, withSound]);

  const flashControl = () => {
    setShowControl(true);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setShowControl(false), 1800);
  };

  const onToggle = () => {
    const v = videoRef.current;
    if (!withSound) {
      // First tap: restart from the beginning, with audio
      setWithSound(true);
      setPaused(false);
      if (v) {
        v.currentTime = 0;
        v.muted = false;
        void v.play().catch(() => {});
      }
      flashControl();
      return;
    }
    if (paused) {
      setPaused(false);
      void v?.play().catch(() => {});
      flashControl();
    } else {
      setPaused(true);
      v?.pause();
      setShowControl(true);
      window.clearTimeout(hideTimer.current);
    }
  };

  const onEnded = () => {
    // Back to the muted autoplay state
    setWithSound(false);
    setPaused(false);
    setShowControl(true);
    const v = videoRef.current;
    if (v) { v.muted = true; v.currentTime = 0; void v.play().catch(() => {}); }
  };

  const playing = withSound && !paused;
  const stateClass = playing ? 'is-sound' : paused ? 'is-paused' : 'is-muted';

  return (
    <div className={`ivideo ${stateClass}${showControl ? ' show-control' : ''}`}>
      {src ? (
        <video
          ref={videoRef}
          className="ivideo__media"
          src={src}
          poster={poster}
          muted
          loop={!withSound}
          playsInline
          preload="metadata"
          onEnded={onEnded}
          style={{ objectPosition: focus }}
        />
      ) : (
        <img className="ivideo__media ivideo__media--still" src={poster} alt="" style={{ objectPosition: focus }} />
      )}

      <div className="ivideo__subtitle" aria-live="off">
        {subtitle.map((l) => (<p key={l}>{l}</p>))}
      </div>

      <button
        type="button"
        className="ivideo__btn"
        onClick={onToggle}
        onMouseEnter={() => setShowControl(true)}
        onMouseLeave={() => playing && flashControl()}
        aria-label={playing ? 'Pause video' : withSound ? 'Resume video' : 'Play video with sound from the start'}
      >
        <img src={playing ? pauseIcon : playIcon} alt="" />
      </button>
    </div>
  );
}
