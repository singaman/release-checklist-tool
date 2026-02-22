const Release = require('../models/Release');

const ALL_STEPS_COUNT = 7;

exports.getAllReleases = async (req, res) => {
    try {
        const releases = await Release.findAll({ order: [['release_date', 'DESC']] });

        // Auto-compute status
        const data = releases.map(release => {
            const r = release.toJSON();
            const completedCount = r.completed_steps ? r.completed_steps.length : 0;
            let status = 'Planned';
            if (completedCount === ALL_STEPS_COUNT) {
                status = 'Done';
            } else if (completedCount > 0) {
                status = 'Ongoing';
            }
            r.status = status;
            return r;
        });

        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getRelease = async (req, res) => {
    try {
        const release = await Release.findByPk(req.params.id);
        if (!release) return res.status(404).json({ error: 'Not found' });
        res.json(release.toJSON());
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createRelease = async (req, res) => {
    try {
        const { name, release_date, additional_info } = req.body;
        const release = await Release.create({
            name,
            release_date,
            additional_info,
            completed_steps: []
        });
        res.status(201).json(release);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.updateRelease = async (req, res) => {
    try {
        const { name, release_date, additional_info, completed_steps } = req.body;
        const release = await Release.findByPk(req.params.id);
        if (!release) return res.status(404).json({ error: 'Not found' });

        if (name !== undefined) release.name = name;
        if (release_date !== undefined) release.release_date = release_date;
        if (additional_info !== undefined) release.additional_info = additional_info;
        if (completed_steps !== undefined) release.completed_steps = completed_steps;

        await release.save();
        res.json(release);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.deleteRelease = async (req, res) => {
    try {
        const release = await Release.findByPk(req.params.id);
        if (!release) return res.status(404).json({ error: 'Not found' });
        await release.destroy();
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
