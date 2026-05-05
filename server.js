const express = require("express");
const path = require("path");
const nodemailer = require("nodemailer");
const bodyParser = require("body-parser");

const app = express();
const port = process.env.PORT || 3000;

//Cocina
const recetas = {
    entradas: [
        { nombre: "Bruschetta", descripcion: "Pan tostado con tomate y albahaca.", imagen: "/images/bruschetta.jpg" },
        { nombre: "Ceviche", descripcion: "Ceviche de camarón con limón y cilantro.", imagen: "/images/ceviche.jpg" }
    ],
    "platos-principales": [
        { nombre: "Plato Pera", descripcion: "Carne salteada con papas y cebolla.", imagen: "/images/pera.jpg" },
        { nombre: "Pasta Carbonara", descripcion: "Pasta con salsa de huevo y panceta.", imagen: "/images/pf2.jpg" }
    ],
    postres: [
        { nombre: "Pastel de Chocolote", descripcion: "Postre italiano con café y mascarpone.", imagen: "/images/postrecho.jpg" },
        { nombre: "Cheesecake", descripcion: "Tarta de queso con base de galleta.", imagen: "/images/cheesecake.jpg" }
    ],
    cocteles: [
        { nombre: "Mojito", descripcion: "Ron, hierbabuena, azúcar y soda.", imagen: "/images/mojito.jpg" },
        { nombre: "Margarita", descripcion: "Tequila, limón y triple sec.", imagen: "/images/margarita.jpg" }
    ]
};
//catering
const eventos = {
    bodas: [
        { nombre: "boda", descripcion: "Pan tostado con tomate y albahaca.", imagen: "/images/bruschetta.jpg" },
       
    ],
    corporativos : [
        { nombre: "ejecutivos", descripcion: "Carne salteada con papas y cebolla.", imagen: "/images/lomo.jpg" },
        
    ],
   sociales: [
        { nombre: "Evento Social", descripcion: "Postre italiano con café y mascarpone.", imagen: "/images/tiramisu.jpg" }
        
    ]
};
//Coteleria
const cocteles = {
    clasicos: [
        { nombre: "Tinto de verano", descripcion: "Tinto de verano", imagen: "/images/tintov.jpg" },
        { nombre: "Padrino", descripcion: "Tinto de verano", imagen: "/images/cpadrino.jpg" },
       
    ],
    modernos : [
        { nombre: "modernos", descripcion: "Carne salteada con papas y cebolla.", imagen: "/images/lomo.jpg" },
        
    ],
   "sin-alcohol": [
        { nombre: "sin-alcohol", descripcion: "Postre italiano con café y mascarpone.", imagen: "/images/tiramisu.jpg" }
        
    ]
};
//Mesa
const meseross = {
    meseros: [
        { nombre: "meseros", descripcion: "Pan tostado con tomate y albahaca.", imagen: "/images/bruschetta.jpg" },
       
    ],
    montaje : [
        { nombre: "montaje", descripcion: "Carne salteada con papas y cebolla.", imagen: "/images/lomo.jpg" },
        
    ]
};


// Configuración de EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Servir archivos estáticos desde la carpeta 'public'
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({ extended: true }));

// Ruta de inicio
app.get("/", (req, res) => {
    res.render("index"); // Renderiza 'index.ejs'
});

// Página principal de servicios
app.get("/cocina/:categoria", (req, res) => {
    const categoria = req.params.categoria;
    const recetasCategoria = recetas[categoria] || [];
    res.render("categoria", { categoria, recetas: recetasCategoria });
});

app.get("/catering/:categoria", (req, res) => {
    const categoria = req.params.categoria;
    const eventosCategoria = eventos[categoria] || [];
    res.render("categoria", { categoria, recetas: eventosCategoria });
});

app.get("/cocteleria/:categoria", (req, res) => {
    const categoria = req.params.categoria;
    const coctelesCategoria = cocteles[categoria] || [];
    res.render("categoria", { categoria, recetas: coctelesCategoria });
});
app.get("/mesa/:categoria", (req, res) => {
    const categoria = req.params.categoria;
    const meserosCategoria = meseross[categoria] || [];
    res.render("categoria", { categoria, recetas: meserosCategoria });
});




// Página principal de servicios
app.get("/cocina/:categoria", (req, res) => {
    const categoria = req.params.categoria;
    const recetasCategoria = recetas[categoria] || [];
    res.render("categoria", { categoria, recetas: recetasCategoria });
});

// Ruta del chef
app.get("/chef", (req, res) => {
    const chef = {
        nombre: "Mirian Anagumbla",
        foto: "/images/chef.jpg", 
        reseña: "Chef con más de 10 años de experiencia en la cocina gourmet. Especializado en cocina mediterránea y de autor, ha trabajado en restaurantes de renombre y ha creado menús innovadores para eventos exclusivos.",
        mision: "Brindar experiencias culinarias únicas a nuestros clientes, creando platos con ingredientes frescos y de alta calidad que fusionan tradición e innovación.",
        vision: "Ser reconocida como uno de los chefs más influyentes en la gastronomía local, ofreciendo un servicio personalizado y de excelencia para cada uno de nuestros clientes.",
        especialidades: ["Paella Valenciana", "Tarta de Manzana", "Sopa de Mariscos"]
    };
    res.render("chef", { chef });
});

// Ruta de recetas
app.get("/recetas", (req, res) => {
    const recetas = [
        {
            nombre: "Pasta Carbonara",
            imagen: "/images/sopa-mariscos.jpeg",
            descripcion: "Una deliciosa receta italiana con tocino y queso.",
            ingredientes: [
                "200g de pasta",
                "100g de tocino",
                "2 yemas de huevo",
                "50g de queso parmesano",
                "Sal y pimienta al gusto"
            ],
            pasos: [
                "Cocina la pasta en agua con sal hasta que esté al dente.",
                "Fríe el tocino hasta que esté crujiente.",
                "Mezcla las yemas con el queso rallado.",
                "Escurre la pasta y agrégala a la sartén con el tocino.",
                "Retira del fuego, añade la mezcla de yemas y queso, y mezcla bien.",
                "Sirve caliente con más queso por encima."
            ]
        },
        {
            nombre: "Pasta Carbonara",
            imagen: "/images/sopa-mariscos.jpeg",
            descripcion: "Una deliciosa receta italiana con tocino y queso.",
            ingredientes: [
                "200g de pasta",
                "100g de tocino",
                "2 yemas de huevo",
                "50g de queso parmesano",
                "Sal y pimienta al gusto"
            ],
            pasos: [
                "Cocina la pasta en agua con sal hasta que esté al dente.",
                "Fríe el tocino hasta que esté crujiente.",
                "Mezcla las yemas con el queso rallado.",
                "Escurre la pasta y agrégala a la sartén con el tocino.",
                "Retira del fuego, añade la mezcla de yemas y queso, y mezcla bien.",
                "Sirve caliente con más queso por encima."
            ]
        }
    ];
    
    res.render("recetas", { recetas });
});
// Ruta de eventos
app.get("/galeria", (req, res) => {
    res.render("galeria"); // Renderiza 'galeria.ejs'
});
// Ruta de servicios
app.get("/servicios", (req, res) => {
    res.render("servicios"); // Renderiza 'servicios.ejs'
});
// Ruta para la página de alquiler de vajillas
app.get("/alquiler", (req, res) => {
    res.render("alquiler"); // Renderiza 'alquiler.ejs'
});

// Ruta para la página de contacto
app.get("/contacto", (req, res) => {
    res.render("contacto"); // Renderiza 'contacto.ejs'
});

// Envío de correos (cuando se envíe el formulario de contacto)
app.post("/send-message", async (req, res) => {
    const { nombre, email, mensaje } = req.body;

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "tuemail@gmail.com", // Tu correo
            pass: "tupassword", // Tu contraseña (mejor si usas OAuth)
        },
    });

    const mailOptions = {
        from: email,
        to: "tuemail@gmail.com", // Tu correo de destino
        subject: `Mensaje de ${nombre}`,
        text: mensaje,
    };

    try {
        await transporter.sendMail(mailOptions);
        res.send("Mensaje enviado con éxito.");
    } catch (error) {
        res.send("Error al enviar el mensaje.");
    }
});

// Iniciar el servidor
app.listen(port, "0.0.0.0", () => {
    console.log(`Servidor corriendo en puerto ${port}`);
});
