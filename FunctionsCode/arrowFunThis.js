

const obj = {
  name: 'Mahendra',
  
  normal: function() {
    console.log(this.name);  // ✓ Prints "Mahendra" (this = obj)
  },
  
  arrow: () => {
    console.log(this.name);  // ✗ Prints undefined (this = global scope)
  }

};

obj.normal();  // Output: Mahendra
obj.arrow();   // Output: undefined


const obj2 = {
  name : 'Mahendra Dube',

  normal : function(){
    console.log(this.name)
  },

  arrow : ()=>{
   console.log(this.name)
  },

  arrow2 : function(){
    return ()=>{
      console.log(this.name)
    }
  }

}

obj2.arrow()
obj2.normal()
obj2.arrow2()()

