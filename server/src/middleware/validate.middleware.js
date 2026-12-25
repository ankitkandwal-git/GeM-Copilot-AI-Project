const validate = (schema) =>{
    return async (req,res,next)=>{
        try{
            req.validateData = await schema.parseAsync({
                body:req.body,
                query:req.query,
                params:req.params,
            });
            next()
        }catch(err){
            next(err)
        }
    }
}

module.exports = validate