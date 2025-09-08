import { selectAllTasks, insertTask, deleteTask } from '../models/Task.js'
import { ApiError } from '../helper/ApiError.js'

// Hakee kaikki taskit -> task.js kautta (selectAllTasks)
// Tarkistaa meneekö läpi, mikäli ei kutsuu next error
const getTasks = async (req, res, next) => {
    try {
        const result = await selectAllTasks()
        return res.status(200).json(result.rows || [])
    } catch (error) {
        return next(error)
    }
}

//Lisätään uusi taski -> Task.js (insertTask)
//Käytössä Apierror ->
const postTask = async (req, res, next) => {
    const { task } = req.body
    console.log("Task to create:", task)
    try {
        if (!task || !task.description || task.description.trim().length === 0) {   //Ei anna syöttää tyhjää kenttää
            return next(new ApiError('Task description is required', 400))
            /* const error = new Error('Task description is required')
            error.status = 400
            return next(error) */
        }
        const result = await insertTask(task.description)
        return res.status(201).json({ id: result.rows[0].id, description: result.rows[0].description })    //palauttaa luodun taskin
    } catch (error) {
        return next(error)
    }
}

//Poistetaan taski id:n perusteella
//Käytössä Apierror ->
const deleteTaskId = async (req, res, next) => {
    try {
        const { id }= req.params
        if (!id||isNaN(id)) {                                   //Tarkistaa onko id kelvollinen
      return next(new ApiError('Needs valid ID', 400))          //Mikäli ei niin ilmoittaa needs valid ID, 400
    }

        const result = await deleteTask(id)                     //Pyytää Task.js poistamaan id:n tietokannasta

        if (result.rowCount === 0) {
            return next (new ApiError('Task not found', 404))   //Mikäli taskia ei olisi, ilmoittaa Task not found, 404
        }
        return res.status(200).json({ id })                     //Poisto onnistui, ilmoittaa onnistumisen 200 + id
    } catch (error) {
        return next(error)                                      //Virhe viedään Index.js virheenkäsittelijään
    }
}

export { getTasks, postTask, deleteTaskId }
