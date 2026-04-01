const streamers = [
  { name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft' },
  { name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends' },
  { name: 'Reven', age: 43, gameMorePlayed: 'League of Legends' },
  { name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us' }
];  
const filteredStreamers = streamers.filter(streamer => 
  streamer.name.toLowerCase().includes('u')
);
console.log(filteredStreamers);
const filteredStreamersByGame = streamers.filter(streamer =>
    streamer.gameMorePlayed.toLowerCase().includes('legends')
);
console.log(filteredStreamersByGame);
const filteredStreamersByAge = streamers.filter(streamer =>
    streamer.age > 35
);
console.log(filteredStreamersByAge);
const filteredStreamersByAgeAndGame = streamers.filter(streamer =>
    streamer.age > 35 && streamer.gameMorePlayed.toLowerCase().includes('legends')
);
console.log(filteredStreamersByAgeAndGame);

