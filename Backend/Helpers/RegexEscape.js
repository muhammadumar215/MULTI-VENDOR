const escapeRegex = (keyword) => {
    return keyword.replace(/[.*+?^$|(){}[\]\\] /g, "//$@")
}

module.exports = escapeRegex;

//What does $& mean?
//“The exact character that was matched”
//Example: 
//If matched +
//$& = +
//\\$&" means:
//“Put a backslash \ in front of the matched character”
//“Find any special regex character and add a \ before it.”