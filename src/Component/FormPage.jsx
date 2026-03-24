import React from "react";
import { useForm } from "react-hook-form";

const FormPage = () => {
  const [allData, setAllData] = React.useState([]);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    setAllData([...allData, data]);
    console.log(data);
    alert("Data added successfully!...");
    reset();
  };

  console.log(allData, "allData");

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div>
          <section class="bg-gray-50 dark:bg-gray-900">
            <div class="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
              <div class="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
                <div class="p-6 space-y-4 md:space-y-6 sm:p-8">
                  <h1 class="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                    add data for the form
                  </h1>
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    class="space-y-4 md:space-y-6"
                  >
                    <div>
                      <label
                        for="name"
                        class="block text-left mb-2 text-sm font-medium text-gray-900 dark:text-white"
                      >
                        Your name
                      </label>
                      <input
                        type="name"
                        id="name"
                        class="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        placeholder="name@company.com"
                        {...register("name", {
                          required: "Please Enter Your Name!",
                        })}
                      />
                    </div>
                    {errors.name && (
                      <p className="text-red-600 text-left">
                        {errors.name.message}
                      </p>
                    )}
                    <div>
                      <label
                        for="email"
                        class="block text-left mb-2 text-sm font-medium text-gray-900 dark:text-white"
                      >
                        Your email
                      </label>
                      <input
                        type="email"
                        id="email"
                        class="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        placeholder="name@company.com"
                        {...register("email", {
                          required: "Please Enter Your Email!",
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: "Please Enter A Valid Email!",
                          },
                        })}
                      />
                    </div>
                    {errors.email && (
                      <p className="text-red-600 text-left">
                        {errors.email.message}
                      </p>
                    )}
                    <div>
                      <label
                        for="mobile"
                        class="block text-left mb-2 text-sm font-medium text-gray-900 dark:text-white"
                      >
                        Mobile Number
                      </label>
                      <input
                        type="mobile"
                        name="mobile"
                        id="mobile"
                        placeholder="••••••••"
                        class="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        {...register("mobile", {
                          required: "Please Enter Your Mobile Number",
                          maxLength: {
                            value: 10,
                            message:
                              "Mobile number must be at most 10 characters long!",
                          },
                        })}
                      />
                    </div>
                    {errors.mobile && (
                      <p className="text-red-600 text-left">
                        {errors.mobile.message}
                      </p>
                    )}
                    <div className="flex justify-beteen">
                      <button
                        type="submit"
                        style={{ background: "blue" }}
                        class="w-full mr-4 text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                      >
                        Add data
                      </button>

                      <button
                        type="reset"
                        style={{ background: "red" }}
                        onClick={() => {
                          reset();
                        }}
                        class="w-full ml-4 text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                      >
                        Reset
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </section>
        </div>
        <div>
          <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">All Data</h1>
            {allData.length > 0 ? (
              <ul className="list-disc pl-5">
                {allData.map((data, index) => (
                  <li key={index} className="mb-2 text-left">
                    <p>
                      <strong>Name:</strong> {data.name}
                    </p>
                    <p>
                      <strong>Email:</strong> {data.email}
                    </p>
                    <p>
                      <strong>Mobile:</strong> {data.mobile}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No data added yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default FormPage;
