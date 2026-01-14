const adminAuth = (req, res, next) => {
  const token = "Tabish";
  const authorized = token === "Tabish";
  if (!authorized) {
    res.send("Unauthorized access");
  } else {
    next();
  }
}

const userAuth = (req, res, next) => {
    const token = "Tabish";
    const authorized = token === "Tabish";
    if(!authorized) {
        res.send("Unauthorized access")
    } else {
        next();
    }
}


module.exports = {
  adminAuth,
  userAuth,
}