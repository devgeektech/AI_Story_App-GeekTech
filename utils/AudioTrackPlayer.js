import React, {useEffect, useRef, useState} from 'react';
import TrackPlayer, {
  Capability,
  useTrackPlayerEvents,
  usePlaybackState,
  State,
  Event,
  Track,
  RepeatMode,
  useProgress,
  AppKilledPlaybackBehavior,
} from 'react-native-track-player';
const TRACK_PLAYER_CONTROLS_OPTS = {
  android: {
    // This is the default behavior
    appKilledPlaybackBehavior:
      AppKilledPlaybackBehavior.StopPlaybackAndRemoveNotification,
  },
  waitforBuffer: true,
  playBuffer: 5,
  stopWithApp: true,
  alwaysPauseOnInterruption: true,
  capabilities: [
    Capability.Play,
    Capability.Pause,
    Capability.SkipToNext,
    Capability.SkipToPrevious,
    Capability.SeekTo,
    Capability.Stop,
  ],
  compactCapabilities: [
    Capability.Play,
    Capability.SkipToNext,
    Capability.SkipToPrevious,
  ],
};

export const AudioTrackPlayer = () => {
  // state vars
  const [selectedTrack, setSelectedTrack] = useState(null);
  const [tracks, setTracks] = useState([]);
  const [isPlaying, setPlaying] = useState(true);
  const [trackTitle, setTrackTitle] = useState();
  const playProgress = useProgress();

  const addAudioToTrackPlayer = async tracks => {
    return new Promise((resolve, reject) => {
      setTracks(tracks);
      TrackPlayer.add(tracks)
        .then(success => resolve(success))
        .catch(error => reject(error));
    });
  };

  const onTrackItemPress = async track => {
    // await TrackPlayer.reset();
    setSelectedTrack(track || null);
  };

  const playNextPrev = async prevOrNext => {
    const currentTrackId = await TrackPlayer.getCurrentTrack();
    if (!currentTrackId) return;
    const trkIndex = tracks?.findIndex(trk => trk.id === currentTrackId);
    const tracksArr = tracks || [];
    if ((prevOrNext === 'next' && trkIndex) || 0 < (tracks?.length || 0) - 1) {
      onTrackItemPress(tracksArr[trkIndex || 0 + 1]);
    }
    if ((prevOrNext === 'prev' && trkIndex) || 0 > 0) {
      onTrackItemPress(tracksArr[trkIndex || 0 - 1]);
    }
  };

  const secondsToHHMMSS = seconds => {
    seconds = Number(seconds);
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor((seconds % 3600) % 60);

    const hrs = h > 0 ? (h < 10 ? `0${h}:` : `${h}:`) : '';
    const mins = m > 0 ? (m < 10 ? `0${m}:` : `${m}:`) : '00:';
    const scnds = s > 0 ? (s < 10 ? `0${s}` : s) : '00';
    return `${hrs}${mins}${scnds}`;
  };

  const initializePlayer = async () => {
    try {
      await TrackPlayer.setupPlayer();
      await TrackPlayer.updateOptions(TRACK_PLAYER_CONTROLS_OPTS);
      await TrackPlayer.setRepeatMode(RepeatMode.Off);
    } catch (e) {
      console.log(e);
      // to-do handle error
    }
  };

  TrackPlayer.addEventListener(Event.PlaybackError, error => {
    TrackPlayer.reset();
  });

  // monitor intterupt when other apps start playing music
  TrackPlayer.addEventListener(Event.PlaybackState, e => {
    if (e.state === State.Paused) {
      // if pause true we need to pause the music
      //   TrackPlayer.pause();
      //   setPlaying(false);
    } else {
      // TrackPlayer.play();
    }
  });

  const getCurrentTrack = async () => {
    const id = await TrackPlayer.getCurrentTrack();
    return id;
  };

  const goNext = async () => {
    await TrackPlayer.skipToNext();
  };
  const goPrv = async () => {
    await TrackPlayer.skipToPrevious();
  };
  const skipToAnyTrack = async index => {
    await TrackPlayer.skip(index);
  };

  const seekTo = async position => {
    return await TrackPlayer.seekTo(position);
  };

  const setRate = async rate => {
    await TrackPlayer.setRate(rate);
  };

  const onPlay = async () => {
    return new Promise((success, error) => {
      try {
        TrackPlayer.play()
          .then(response => {
            success(response);

            setPlaying(true);
          })
          .catch(err => error(err));
      } catch (e) {
        console.log('e', e);
      }
    });
  };

  const onReset = () => {
    return new Promise((success, error) => {
      try {
        TrackPlayer.reset()
          .then(value => {
            success(value);
          })
          .catch(err => {
            error(err);
          });

        setPlaying(false);
      } catch (e) {
        console.log('e', e);
      }
    });
  };

  const onStop = () => {
    return new Promise((success, error) => {
      try {
        TrackPlayer.removeUpcomingTracks()
          .then(value => {
            success(value);
          })
          .catch(err => {
            error(err);
          });

        setPlaying(false);
      } catch (e) {
        console.log('e', e);
      }
    });
  };

  const onPlayPausePress = async () => {
    try {
      const state = await TrackPlayer.getState();
      console.log('TrackPlayer.getState', state);
      if (state === State.Playing) {
        await TrackPlayer.pause();
        setPlaying(false);
      }

      if (state === State.Paused) {
        await TrackPlayer.play();
        setPlaying(true);
      }
    } catch (e) {
      console.log('e', e);
    }
  };

  return {
    initializePlayer,
    onPlayPausePress,
    goNext,
    goPrv,
    secondsToHHMMSS,
    playNextPrev,
    addAudioToTrackPlayer,
    isPlaying,
    onPlay,
    onReset,
    tracks,
    getCurrentTrack,
    skipToAnyTrack,
    seekTo,
    setRate,
    onStop,
    playProgress,
  };
};
