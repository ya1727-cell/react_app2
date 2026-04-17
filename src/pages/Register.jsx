import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Register() {
  const navigate = useNavigate();
  
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({ mode: "onTouched" }); 

  const onSubmit = (data) => {
    alert(JSON.stringify(data, null, 2));
    navigate("/"); 
  };

  return (
    <div className="max-w-md mx-auto p-8 bg-white border rounded-2xl shadow-lg mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">Register Form</h2>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
     
        <div>
          <label className="text-sm font-medium">Name</label>
          <Input {...register("name", { required: "Name is required" })} />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="text-sm font-medium">Email Address</label>
          <Input {...register("email", { 
            required: "Email is required",
            pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" }
          })} />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>


        <div>
          <label className="text-sm font-medium">Username</label>
          <Input {...register("username", { 
            required: "Username is required",
            validate: v => !v.includes(" ") || "No spaces allowed" 
          })} />
          {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username.message}</p>}
        </div>

    
        <div>
          <label className="text-sm font-medium">Password</label>
          <Input type="password" {...register("password", { 
            required: "Password is required",
            minLength: { value: 8, message: "At least 8 characters" },
            pattern: {
              value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/,
              message: "Must contain Uppercase, Lowercase, Number and Special character"
            }
          })} />
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
        </div>

    
        <div>
          <label className="text-sm font-medium">Confirm Password</label>
          <Input type="password" {...register("confirmPassword", { 
            required: "Please confirm your password",
            validate: (val) => val === watch('password') || "Passwords do not match"
          })} />
          {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>}
        </div>

        <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
          Register
        </Button>
      </form>
    </div>
  );
}