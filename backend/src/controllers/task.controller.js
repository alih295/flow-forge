const commentModel = require("../models/comment.model");
const taskModel = require("../models/Task.model");
const userModel = require("../models/user.model");
const workspaceMemberModel = require("../models/workspace.member.model");
const createActivityLog = require("../services/activity.log.service");
const createNotification = require("../services/notification.service");
const { getIO } = require("../socket/socket");
const activityLogModel = require("../models/activity.log.model");

const createTask = async (req, res, next) => {
  try {
    const { workspaceId } = req.params;
    const { title, description, assignedTo, priority, dueDate } = req.body;
    if (
      req.user.role !== "admin" &&
      !["owner", "manager"].includes(req.workspaceMember.role)
    ) {
      const err = new Error("you don't have a permission to this route");
      err.statusCode = 400;
      return next(err);
    }
    if (assignedTo) {
      const user = await userModel.findById(assignedTo);
      if (!user) {
        const err = new Error("assigned user not found");
        err.statusCode = 400;
        return next(err);
      }
      const isAssignedUser = await workspaceMemberModel.findOne({
        workspace: req.workspace._id,
        user: assignedTo,
        status: "active",
      });
      if (!isAssignedUser) {
        const err = new Error("assigne user musta be a member of workspace");
        err.statusCode = 400;
        return next(err);
      }
    }

    const createdTask = await taskModel.create({
      title,
      description,
      assignedTo,
      createdBy: req.user._id,
      workspace: req.workspace._id,
      priority,
      dueDate,
    });
    if (createdTask) {
      await createActivityLog({
        workspaceId: req.workspace._id,
        userId: req.user._id,
        action: "new task created",
        entityType: "task",
        entityId: createdTask._id,
      });
      await createNotification({
        senderId: req.user._id,
        workspaceId: req.workspace._id,
        recipientId: assignedTo,
        type: "task_assigned",
        title: "new task is assigned",
        message: "task is created and assigned to you",
        entityType: "task",
        entityId: createdTask._id,
      });
      const io = getIO();

      io.to(`user:${createNotification.recipientId}`).emit("new notification", {
        notification: createNotification,
      });

      return res.status(200).json({ success: true, task: createdTask });
    }
  } catch (err) {
    return next(err);
  }
};
const getTasks = async (req, res, next) => {
  try {
    const tasks = await taskModel
      .find({ workspace: req.workspace._id })
      .populate("assignedTo", "name email")
      .populate("createdBy", "name email");

    if (!tasks) {
      const err = new Error("task not found");
      err.statusCode = 400;
      return next(err);
    }

    return res.status(200).json({
      success: true,
      tasks,
    });
  } catch (err) {
    return next(err);
  }
};

const updateTaskDetails = async (req, res, next) => {
  try {
    const { taskId } = req.params;
    const { title, description, priority, dueDate, assignedTo } = req.body;

    if (
      req.user.role !== "admin" &&
      !["owner", "manager"].includes(req.workspaceMember.role)
    ) {
      const err = new Error("you don't have to access this route");
      err.statusCode = 400;
      return next(err);
    }

    const task = await taskModel.findOne({
      workspace: req.workspace._id,
      _id: taskId,
    });
    if (!task) {
      const err = new Error("please chose a valid task");
      err.statusCode = 403;
      return next(err);
    }
    if (assignedTo) {
      const isAssignedUser = await workspaceMemberModel.findOne({
        workspace: req.workspace._id,
        user: assignedTo,
        status: "active",
      });
      if (!isAssignedUser) {
        const err = new Error("please choose a valid user");
        err.statusCode = 400;
        return next(err);
      }
      task.assignedTo = assignedTo;
      await createNotification({
        senderId: req.user._id,
        workspace: task.workspace._id,
        recipientId: assignedTo,
        workspaceId: req.workspace._id,
        type: "update_task_details",
        title: "update user ",
        message: "update user of a workspace like add new or previous user",
        entityType: "task",
        entityId: task._id,
      });
    }
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (priority !== undefined) task.priority = priority;
    if (dueDate !== undefined) task.dueDate = dueDate;

    await task.save();
    await createActivityLog({
      workspaceId: req.workspace._id,
      userId: req.user._id,
      action: "update task details",
      entityType: "task",
      entityId: task._id,
    });

    return res.status(200).json({ success: true, task });
  } catch (err) {
    return next(err);
  }
};

const updateTaskStatus = async (req, res, next) => {
  try {
    const { taskId } = req.params;
    const { status } = req.body;
    if (!["todo", "in-progress", "completed"].includes(status)) {
      const err = new Error("Please choose a valid status");
      err.statusCode = 400;
      return next(err);
    }

    const task = await taskModel.findOne({
      _id: taskId,
      workspace: req.workspace._id,
    });
    if (!task) {
      const err = new Error("task not found");
      err.statusCode = 400;
      return next(err);
    }
    if (req.user.role === "admin") {
    } else if (["owner", "manager"].includes(req.workspaceMember.role)) {
    } else if (task.assignedTo.toString() === req.user._id.toString()) {
    } else {
      const err = new Error("you can;t update the status");
      err.statusCode = 400;
      return next(err);
    }

    task.status = status;
    await task.save();
    await createActivityLog({
      workspaceId: req.workspace._id,
      userId: req.user._id,
      action: "change the staus of task",
      entityType: "task",
      entityId: task._id,
    });
    await createNotification({
      senderId: req.user._id,
      recipientId: task.assignedTo,
      workspaceId: req.workspace._id,
      type: "task",
      title: "status changed",
      message: "update status of task",
      entityType: "task",
      entityId: task._id,
    });

    return res.status(200).json({ success: true, task });
  } catch (err) {
    return next(err);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const { taskId } = req.params;

    if (
      req.user.role !== "admin" &&
      !["owner", "manager"].includes(req.workspaceMember?.role)
    ) {
      const err = new Error("you don't have permission to this route");
      err.statusCode = 403;
      return next(err);
    }

    const task = await taskModel.findOne({
      _id: taskId,
      workspace: req.workspace._id,
    });
    if (!task) {
      const err = new Error("task not found");
      err.statusCode = 404;
      return next(err);
    }
    await taskModel.findByIdAndDelete(task._id);
    await createActivityLog({
      userId: req.user._id,
      workspaceId: req.workspace._id,
      action: "delete task",
      entityType: "task",
      entityId: taskId,
      description: "task is deleted ",
    });
    return res.status(200).json({ success: true, message: "task is deleted" });
  } catch (err) {
    return next(err);
  }
};
const getWorkspaceMember = async (req, res, next) => {
  try {
    const { workspaceId } = req.params;
    const members = await workspaceMemberModel
      .find({ workspace: workspaceId, status: "active" })
      .populate("user", "name email role ");
    return res.status(200).json({ success: true, members });
  } catch (err) {
    return next(err);
  }
};

const getAllTasks = async (req, res, next) => {
  try {
    const isAdmin = req.user.role === "admin";
    const { search } = req.query;
    let filter = {};

    if (!isAdmin) {
      const err = new Error("you can not access this route");
      err.statusCode = 403;
      return next(err);
    }
    if (search?.trim()) {
      const searchText = search.trim();
      const escapedSearch = searchText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escapedSearch, "i");

      filter.$or = [
        { title: regex },
        { description: regex },
        { status: regex },
        { priority: regex },
      ];
    }
    const [tasks, completedTask, inProgressTask, todoTask, totalTask] =
      await Promise.all([
        taskModel
          .find(filter)
          .populate("workspace")
          .populate("assignedTo", "name"),

        taskModel.countDocuments({
          status: "completed",
        }),
        taskModel.countDocuments({
          status: "in-progress",
        }),
        taskModel.countDocuments({
          status: "todo",
        }),
        taskModel.countDocuments(),
      ]);
    return res.status(200).json({
      success: true,
      tasks,
      totalTask,
      completedTask,
      inProgressTask,
      todoTask,
    });
  } catch (err) {
    return next(err);
  }
};

const getTaskById = async (req, res, next) => {
  try {
    const { taskId } = req.params;
    const task = await taskModel
      .findById(taskId)
      .populate("workspace", "name")
      .populate("assignedTo", "name profile email role ")
      .populate("createdBy", "name role email profile");
    const isAdmin = req.user.role === "admin";

    const isAssignedUser =
      req.user._id.toString() === task.assignedTo.toString();
    const memberShip = await workspaceMemberModel.findOne({
      workspace: task.workspace,
      user: req.user._id,
      status: "active",
    });
    const hasWorkspaceAccess = Boolean(memberShip);
    if (!isAdmin && !isAssignedUser && !hasWorkspaceAccess) {
      const err = new Error("you don't have access to this");
      err.statusCode = 403;
      return next(err);
    }
    
    const comment = await commentModel
      .find({
        task: task._id,
        workspace: task.workspace,
      })
      .populate("user", "name profile email");
    const taskActivity = await activityLogModel.find({ entityId: task._id });
    
  
    return res
      .status(200)
      .json({ success: true, task, comment, taskActivity });
  } catch (err) {
    return next(err);
  }
};

const getTask = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const [totalTask, todoTask, inProgressTask, completedTask] =
      await Promise.all([
        taskModel
          .find({ assignedTo: userId })
          .populate("workspace")
          .populate("createdBy"),
        taskModel.countDocuments({ assignedTo: userId, status: "todo" }),
        taskModel.countDocuments({ assignedTo: userId, status: "in-progress" }),
        taskModel.countDocuments({ assignedTo: userId, status: "completed" }),
      ]);

    res.status(200).json({
      success: true,
      totalTask,
      todoTask,
      inProgressTask,
      completedTask,
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTaskDetails,
  updateTaskStatus,
  deleteTask,
  getWorkspaceMember,
  getAllTasks,
  getTaskById,
  getTask,
};
