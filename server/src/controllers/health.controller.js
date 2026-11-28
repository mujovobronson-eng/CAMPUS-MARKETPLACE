const getHealth = (req, res) => {
    res.json({status: 'ok' , app: 'CampusConnect API'});
};

module.exports = {getHealth};