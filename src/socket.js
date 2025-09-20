let io;
function initSocket(server){
  const { Server } = require('socket.io');
  io = new Server(server, { cors: { origin: '*' }});
  io.on('connection', socket => {
    console.log('Socket connected', socket.id);
    socket.on('joinProject', projectId => {
      socket.join(projectId);
    });
  });
}
function emitToProject(projectId, event, payload){
  if(!io) return;
  io.to(projectId).emit(event, payload);
}
module.exports = { initSocket, emitToProject };
