export const videos = {
  opening: '/videos/01-h264.mp4',
  tourIntro: '/videos/02-h264.mp4'
};

export const tourScreens = [
  {
    id: 'opening',
    type: 'video',
    source: videos.opening,
    loop: true,
    muted: false,
    advanceOnTap: true,
    advanceOnEnd: false
  },
  {
    id: 'tour-intro',
    type: 'video',
    source: videos.tourIntro,
    loop: false,
    muted: false,
    advanceOnTap: false,
    advanceOnEnd: true
  },
  {
    id: 'video-3-placeholder',
    type: 'blank'
  }
];
