//ensure user is authenticated before allowing access to certain routes
const isAuthenticated = (req, res, next) => {
    if(req.isAuthenticated()){
        return next();
    }
    res.redirect('/login'); // if user is not authenticated, redirect to login page
}
// checks if a logged in user has the role of 'manager' before allowing access to manager-specific routes
const isAdmin  = (req, res, next) => {
    if(req.isAuthenticated() && req.user.role === 'Admin'){
        return next();
    }
    res.status(403).send('Access denied'); // if user is not authenticated or does not have the 'manager' role, send a 403 Forbidden response
}
const isAttendant  = (req, res, next) => {
    if(req.isAuthenticated() && req.user.role === 'Attendant'){
        return next();
    }
    res.status(403).send('Access denied'); // if user is not authenticated or does not have the 'attendant' role, send a 403 Forbidden response
}
const isManager = (req, res, next)  => {
    if(req.isAuthenticated() && req.user.role=== 'Manager'){
    return next();
    }
    res.status(403).send ('Access denied');
    return next();
}
module.exports= {isAuthenticated, isAdmin,isManager,isAttendant}
