import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import InputMask from 'react-input-mask';
import * as yup from 'yup';


const FormValidation = () => {
  const validationSchema = yup.object().shape({
    first_name: yup.string().required('First name is required'),
    last_name: yup.string().required('Last name is required'),
    email: yup
      .string()
      .email('Invalid email format')
      .required('Email is required'),
    password: yup
      .string()
      .min(6, 'Password must be at least 6 characters')
      .required('Password is required'),
    confirm_password: yup
      .string()
      .oneOf([yup.ref('password'), null], 'Passwords must match')
      .required('Confirm password is required'),
    phone_number: yup
      .string()
      .matches(
        /^(\d{3}-\d{3}-\d{4})$/,
        'Phone number must be in the format 123-456-7890'
      )
      .required('Phone number is required'),
    company: yup.string().required('Company name is required'),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
  });
  const submitFormData = (data) => {
    console.log('Form Submitted: ', data);
    reset();
  };
  return (
    <>
      <form
        className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto'
        onSubmit={handleSubmit(submitFormData)}
      >
        <div>
          <label
            htmlFor='first_name'
            className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'
          >
            First name<span className='text-red-500'>*</span>
          </label>
          <input
            type='text'
            id='first_name'
            {...register('first_name')}
            className='shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-sm-light'
            placeholder='Enter your first name'
          />
          {errors.first_name && (
            <label className='text-red-500 text-sm'>
              {errors.first_name.message}
            </label>
          )}
        </div>

        <div>
          <label
            htmlFor='last_name'
            className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'
          >
            Last name<span className='text-red-500'>*</span>
          </label>
          <input
            type='text'
            id='last_name'
            {...register('last_name')}
            className='shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-sm-light'
            placeholder='Enter your last name'
          />
          {errors.last_name && (
            <label className='text-red-500 text-sm'>
              {errors.last_name.message}
            </label>
          )}
        </div>

        <div>
          <label
            htmlFor='email'
            className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'
          >
            Email address<span className='text-red-500'>*</span>
          </label>
          <input
            type='email'
            id='email'
            {...register('email')}
            className='shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-sm-light'
            placeholder='name@flowbite.com'
          />
          {errors.email && (
            <label className='text-red-500 text-sm'>
              {errors.email.message}
            </label>
          )}
        </div>

        <div>
          <label
            htmlFor='password'
            className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'
          >
            Password<span className='text-red-500'>*</span>
          </label>
          <input
            type='password'
            id='password'
            {...register('password')}
            className='shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-sm-light'
            placeholder='Enter your password'
          />
          {errors.password && (
            <label className='text-red-500 text-sm'>
              {errors.password.message}
            </label>
          )}
        </div>

        <div>
          <label
            htmlFor='confirm_password'
            className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'
          >
            Confirm password<span className='text-red-500'>*</span>
          </label>
          <input
            type='password'
            id='confirm_password'
            {...register('confirm_password')}
            className='shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-sm-light'
            placeholder='Confirm your password'
          />
          {errors.confirm_password && (
            <label className='text-red-500 text-sm'>
              {errors.confirm_password.message}
            </label>
          )}
        </div>
        <div className="mb-5">
        <label
          htmlFor="phone_number"
          className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
        >
          Phone number<span className='text-red-500'>*</span>
        </label>
        <InputMask
          mask="999-999-9999"
          {...register('phone_number')}
        >
          {(inputProps) => (
            <input
              {...inputProps}
              type="tel"
              id="phone_number"
              className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-sm-light"
              placeholder="123-456-7890"
            />
          )}
        </InputMask>
        {errors.phone_number && (
          <label className="text-red-500 text-sm">
            {errors.phone_number.message}
          </label>
        )}
      </div>

        <div>
          <label
            htmlFor='company'
            className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'
          >
            Company<span className='text-red-500'>*</span>
          </label>
          <input
            type='text'
            id='company'
            {...register('company')}
            className='shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-sm-light'
            placeholder='Company name'
          />
          {errors.company && (
            <label className='text-red-500 text-sm'>
              {errors.company.message}
            </label>
          )}
        </div>

        <div className='col-span-full flex justify-end'>
          <button
            type='submit'
            className='text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800'
          >
            Submit
          </button>
        </div>
      </form>
    </>
  );
};

export default FormValidation;
