const { PATIENTS } = require("../data/seed");
exports.startVitalsStream = (io) => {
  setInterval(() => {
    PATIENTS.filter(p=>p.status==="admitted"||p.status==="critical").forEach(p => {
      const vital = {
        patientId: p.id, timestamp: new Date().toISOString(),
        heartRate: Math.floor(60+Math.random()*40),
        systolic: Math.floor(100+Math.random()*50),
        diastolic: Math.floor(65+Math.random()*25),
        spo2: +(95+Math.random()*5).toFixed(1),
        temp: +(36+Math.random()*2).toFixed(1),
      };
      io.to(`vitals:${p.id}`).emit("vitals:update", vital);
    });
  }, 3000);
};