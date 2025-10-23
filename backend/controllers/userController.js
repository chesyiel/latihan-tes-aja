const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.createUser = async (req, res) => {
    try {
        const {name, email, age} = req.body;
        const user = await prisma.user.create({
            data: {name, email, age: Number(age)},
        });
        res.json({message: 'User created successfully', user});
} catch (error){
    res.status(500).json({error: error.message});
}
};

exports.getAllUser = async (req, res) => {
    try {
        const users = await prisma.user.findMany();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message});
    }
    };

exports.getUserById = async (req, res) => {
    try{
        const{id} = req.params;
        const user = await prisma.user.findUnique({
             where: { id: Number(id)},
        });
        if (!user) return res.status(404).json({ message: 'User not found'});
        res.json(user);
    }   catch (error) {
        res.status(500).json({error: error.mesage});
    }
};

exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, age } = req.body;

    // cek apakah email sudah dipakai user lain
    if (email) {
      const existingUser = await prisma.user.findUnique({
        where: { email },
      });

      if (existingUser && existingUser.id !== Number(id)) {
        return res.status(400).json({ error: "Email already in use" });
      }
    }

    // data dinamis: hanya update field yang ada
    const data = {};
    if (name) data.name = name;
    if (email) data.email = email;
    if (age !== undefined) data.age = Number(age);

    const user = await prisma.user.update({
      where: { id: Number(id) },
      data,
    });

    res.json({ message: "User updated successfully", user });
  } catch (error) {
    if (error.code === "P2025") {
      // Prisma error kalau record tidak ada
      return res.status(404).json({ error: "User not found" });
    }
    res.status(500).json({ error: error.message });
  }
};


//delete
exports.deleteUser = async (req, res) => {
    try{
        const{id} = req.params;
        await prisma.user.delete({where: { id: Number(id)}});
        res.json({ message: 'User deleted successfully' });
    }   catch (error) {
        res.status(500).json({error: error.message});
    }
};


