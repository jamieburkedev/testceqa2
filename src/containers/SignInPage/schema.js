import { validate } from 'state-template';

const signInSchema = {
    email: {
        required: true,
        name: 'email',
        label: 'Email',
        placeholder: 'email address',
        validate: [validate.isValidEmail]
    },
};


export default signInSchema;