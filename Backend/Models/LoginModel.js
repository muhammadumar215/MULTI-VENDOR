const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = mongoose.Schema({
    username:{
        type:String,
        required:true,
        trim:true // remove extra spaces from start and end
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true, //database store email into lowercase always
        trim:true
    },
    password:{
        type:String,
        required:true,
        select:false // password is hidden by default
    },
    role:{
        type: [String],
        enum:["user", "seller" , "admin"],
        default: ["user"],
        required: true
    },
    profileImage:{
        url:{
            type:String
        },
        publicId:{
            type:String
        }
    },
    //SELLER FIELDS
    accountStatus:{
        type:String,
        enum:["ACTIVE","RESTRICTED","REJECTED","ONBOARDING","NOT CONNECTED","INCOMPLETE"],
        default:"NOT CONNECTED"
    },
    stripeAccountId:{ //seller bank account inside stripe.
        type:String,
        default:null
    },
    stripeOnBoardingCompleted:{ //seller giving stripe their details.
        type:Boolean,
        default:false
    },
    payoutsEnabled:{ // user are able to withdraw money
        type:Boolean,
        default:false
    },
    chargesEnabled:{ //user are able to receive customer money
        type:Boolean,
        default:false
    },
    stripeRequirements:{
        currentlyDue:[String],
        eventuallyDue:[String],
        pastDue:[String],
        disabledReason:String
    },
    stripeIssues:[{
        code:String,
        reason:String,
        requirement:String
    }]
    

},
   {timestamps:true});

userSchema.pre("save", async function(){
    if(!this.isModified("password")) return ;
    this.password = await bcrypt.hash(this.password, 10);
})


const loginModel = new mongoose.model("User", userSchema);
module.exports = loginModel;

/*we explicitly ask for password
User.findOne({ email }).select("+password")
what pre means it means before saving this user and run this before .save() or .create()
"this" means the current user document
why .save() it triggers on both .save() and .create()
1. ✅ requirements

This is the heart of onboarding status

account.requirements = {
  currently_due: [],
  eventually_due: [],
  past_due: [],
  disabled_reason: null,
  errors: []
}*/