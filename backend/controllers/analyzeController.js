const { processText } = require("./uploadController.js")


const analyze = (req,res)=>{
    console.log("logged")
    console.log(req.body)
    const result = req.body.text
    console.log(req.body.text)
    const text = req.body.text
    processText(text)

}

module.exports = analyze