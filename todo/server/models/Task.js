import { pool } from '../helper/db.js' //Yhteys tietokantaan

//Hakee luodut taskit tietokannasta, palauttaa taskcontrollerille
const selectAllTasks = async () => {
    return await pool.query('SELECT * FROM task')
}

//Lisää uuden taskin tietokantaan ja palauttaa heti luodun rivin
const insertTask = async (description) => {
    return await pool.query('insert into task (description) values ($1) returning *', [description])
}

//Poistaa taskin tietokannasta (postgreSQL) annetulla id:llä
const deleteTask = async (id) => {
    return await pool.query('DELETE FROM task WHERE id = $1 returning *', [id])
}


export { selectAllTasks, insertTask, deleteTask}
