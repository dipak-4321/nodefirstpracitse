const setMessage = (msg) => {
    return (JSON.stringify({message : msg}))
}

const type = {"Content-Type" : "application/json"}

module.exports = {type, setMessage}