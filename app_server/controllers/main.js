const index = (req, res) => {
    res.render('index', {
        title: 'Hostel Management System'
    });
};

module.exports = {
    index
};