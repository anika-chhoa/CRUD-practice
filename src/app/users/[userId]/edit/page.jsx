import { UpdateUser } from "@/app/lib/actions";
import { getUserById } from "@/app/lib/data";
import { Button, Input, Label, Modal, TextField } from "@heroui/react";

const UserEditPage = async ({params}) => {
    const {userId}=await params;
    const user = await getUserById(userId);
    console.log('editing user',user)

    const updateUserWrapper=async (formData)=>{
        "use server"
        return UpdateUser(userId,formData)
    }
  return (
    <div className="p-6">
      <h2 className="font-bold my-3 text-center">Edit Profile: {user.name}</h2>
      <div className="w-1/2 mx-auto">
        <form action={updateUserWrapper} className="flex flex-col gap-4">
          <TextField className="w-full" name="name" defaultValue={user?.name} type="text">
            <Label>Name</Label>
            <Input placeholder="Enter your name" />
          </TextField>
          <TextField className="w-full" name="email" defaultValue={user?.email} type="email">
            <Label>Email</Label>
            <Input placeholder="Enter your email" />
          </TextField>
          <TextField className="w-full" name="role" defaultValue={user?.role} type="tel">
            <Label>Role</Label>
            <Input placeholder="Enter your role" />
          </TextField>
          <Modal.Footer>
            <Button slot="close" variant="secondary">
              Cancel
            </Button>
            <Button type="submit" slot="close">
              Update User
            </Button>
          </Modal.Footer>
        </form>
      </div>
    </div>
  );
};

export default UserEditPage;
