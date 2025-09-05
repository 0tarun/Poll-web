const Poll = require('./poll')
exports.createPollGetController=(req, res, next) =>{
    console.log('creategetpollcontroller')
     res.render('create')
   
}

exports.createPollPostController =async(req, res, next) => {
    let {title, description, options}=req.body;

    options=options.map(opt=>{
        return {
            name: opt,
            vote: 0
        }
    })
    
    //poll object creation || poll document creation
    const poll= new Poll(
        {
            title,
            description,
            options
        
        }
    )
     try{
        await poll.save();
        res.redirect('/polls')

     }catch(e)
     {
        console.log(e);
     }
}

exports.getPolls=async (req,res,next)=>{
    try{
        const polls=await Poll.find();
        res.render('polls',{polls})
    }catch(e){
        console.log(e);
    }
}

exports.viewPollGetController = async (req, res, next) => {
    let id = req.params.id;
    try {
        let poll = await Poll.findById(id);
        let options = [...poll.options];
        let totalVote = poll.totalVote || 0;

        // Calculate percentage results
        let result = options.map(option => {
            let percentage = totalVote === 0 ? 0 : (option.vote * 100) / totalVote;
            return {
                name: option.name,
                percentage: percentage
            };
        });

        res.render('viewsPoll', { poll, result }); // Pass result to the view
    } catch (e) {
        console.log(e);
    }
}

exports.viewPollPostController = async (req, res, next) => {
    let id = req.params.id;
    let optionId = req.body.option;
    try {
        let poll = await Poll.findById(id);
        let option = poll.options.id(optionId);
        if (!option) {
            return res.status(400).send('Invalid option selected.');
        }
        option.vote += 1;
        poll.totalVote += 1;
        await poll.save();
        res.redirect('/polls/' + id);
    } catch (e) {
        console.log(e);
    }
}