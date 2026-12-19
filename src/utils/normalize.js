import {
  demoThumbnailUrl,
  demoProfilePicture,
} from './constants';

const firstImage = (images, fallback) => images?.[0]?.url || fallback;

// Maps a youtube138 search result into the shape used by VideoCard.
export const normalizeVideoItem = (entry) => {
  const video = entry?.video;

  if (!video?.videoId) return null;

  return {
    id: { videoId: video.videoId },
    snippet: {
      title: video.title,
      channelId: video.author?.channelId,
      channelTitle: video.author?.title,
      thumbnails: { high: { url: firstImage(video.thumbnails, demoThumbnailUrl) } },
    },
  };
};

// Maps a youtube138 channel result into the shape used by ChannelCard.
export const normalizeChannelItem = (entry) => {
  const channel = entry?.channel;

  if (!channel?.channelId) return null;

  return {
    id: { channelId: channel.channelId },
    snippet: {
      title: channel.title,
      thumbnails: { high: { url: firstImage(channel.avatar, demoProfilePicture) } },
    },
    statistics: { subscriberCount: channel.stats?.subscribers },
  };
};

export const normalizeSearchResults = (data) =>
  (data?.contents || [])
    .map((entry) => {
      if (entry?.type === 'video') return normalizeVideoItem(entry);
      if (entry?.type === 'channel') return normalizeChannelItem(entry);
      return null;
    })
    .filter(Boolean);

export const normalizeVideoDetail = (data) => {
  if (!data?.videoId) return null;

  return {
    id: { videoId: data.videoId },
    snippet: {
      title: data.title,
      channelId: data.author?.channelId,
      channelTitle: data.author?.title,
      thumbnails: { high: { url: firstImage(data.thumbnails, demoThumbnailUrl) } },
    },
    statistics: {
      viewCount: data.stats?.views,
      likeCount: data.stats?.likes,
    },
  };
};

export const normalizeChannelDetail = (data) => {
  if (!data?.channelId) return null;

  return {
    id: { channelId: data.channelId },
    snippet: {
      title: data.title,
      thumbnails: { high: { url: firstImage(data.avatar, demoProfilePicture) } },
    },
    statistics: { subscriberCount: data.stats?.subscribers },
  };
};
