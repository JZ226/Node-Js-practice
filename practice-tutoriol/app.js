const intro = require('./name');
const SayHi = require('./util');
const data = require('./array_obj')

// we call directly file with require an in this file we call function which run automatically 
require('./add_function')

  console.log(data);
  console.log(intro);
  SayHi(intro.Name);