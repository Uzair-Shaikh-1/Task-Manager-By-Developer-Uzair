const Task = require("../modals/task.js")
const asyncWrapper = require("../middleware/async.js")

const getAllTasks = asyncWrapper(async (req, res) => {
    const tasks = await Task.find({})
    res.status(200).json({ tasks: tasks })
})


const createTasks = async (req, res) => {
    try {

        const task = await Task.create(req.body)
        res.status(201).json({ msg: "Task Created Successfully", task })
    }
    catch (err) {
        res.status(500).json({ msg: err })
    }
}
const getTasks = async (req, res) => {
    try {
        const { id: taskID } = req.params
        const task = await Task.findOne({ _id: taskID })
        if (!task) {
            return res.status(404).json({ msg: `no task with this id` })
        }

        res.status(200).json({ msg: "Task Fetched Successfully", task })
    } catch (err) {
        res.status(500).json({ msg: err })
    }

}



const updateTasks = async (req, res) => {
    try {
        const { id: taskID } = req.params
        const task = await Task.findByIdAndUpdate({ _id: taskID }, req.body, {
            new: true,
            runValidators: true
        })
        if (!task) {
            return res.status(404).json({ msg: `no task with this id` })
        }
        res.status(200).json({ msg: " Task Updated Successfully", task })
    } catch (err) {
        res.status(500).json({ msg: err })
    }

}
const deleteTasks = async (req, res) => {
    try {
        const { id: taskID } = req.params
        const task = await Task.findOneAndDelete({ _id: taskID })
        if (!task) {
            return res.status(404).json({ msg: `no task with this id` })
        }

        res.status(200).json({ msg: " Task Deleted Successfully", task })
    } catch (err) {
        res.status(500).json({ msg: err })
    }
}
module.exports = {
    getAllTasks,
    createTasks,
    getTasks,
    updateTasks,
    deleteTasks,


}