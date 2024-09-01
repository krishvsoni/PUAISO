import axios from 'axios';

const getUserIP = async (req, res, next) => {
  const userIP = req.headers['x-forwarded-for'] || req.socket.remoteAddress || null;

  try {
    const response = await axios.get(`https://api.opencagedata.com/geocode/v1/json`, {
      params: {
        key: '9c420bc4c89f43269456a20cefbff5c7',
        q: userIP, 
        no_annotations: 1,
      },
    });

    req.userLocation = response.data;
  } catch (error) {
    console.error('Failed to fetch user location:', error.message);
    req.userLocation = null;
  }

  next();
};

export default getUserIP;
