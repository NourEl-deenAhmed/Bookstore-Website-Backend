export const userValidationSchema = {
    name: {
        trim:true,
        notEmpty: {errorMessage: "Name can't be empty"},
        isString: {errorMessage: "Name must be a string"},
        isLength: {
            options: {
                min:2,
                max:50
            },
            errorMessage: "title must not exceed 50 characters"
        }
    },
        email: {
            isEmail: {errorMessage: "This field must be an email"}
        },
        age: {
            notEmpty: {errorMessage: "Age can't be empty"},
            isInt: {errorMessage: "Age Must be a number"}
        }
};
export const bookValidationSchema = {
    title: {
        trim:true,
        notEmpty: {errorMessage: "Title can't be empty"},
        isString: {errorMessage: "Title must be a string"},
        isLength: {
            options: {
                min:2,
                max:50
            },
            errorMessage: "title must not exceed 50 characters"
        },
        escape:true
    },

     author: {
        trim:true,
        notEmpty: {errorMessage: "Author can't be empty"},
        isString: {errorMessage: "Author must be a string"},
        isLength: {
            options: {
                min:2,
                max:50
            },
            errorMessage: "title must not exceed 50 characters"
        },
        escape:true // prevents xss attacks:  
    },
    price: {
        isFloat: { 
        options: {min:0},
        errorMessage: "Price must be a number"},
        toFloat: true,
        escape:true
    },
    inStock: {
        isBoolean: {errorMessage: "inStock status must be a boolean"},
        toBoolean:true,
        escape:true
    },
    genre: {
        escape:true
    }

};