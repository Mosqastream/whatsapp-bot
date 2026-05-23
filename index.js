
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const USUARIOS = ['51920678725','51955017396']; // ambos números autorizados
const CONTACTO = '593998973396'; // contacto que dará el código

const client = new Client({ authStrategy: new LocalAuth() });

client.on('qr', qr => qrcode.generate(qr, {small:true}));
client.on('ready', () => console.log('Bot listo!'));

client.on('message', async msg => {
    if(USUARIOS.some(u => msg.from.includes(u)) && msg.body.startsWith('/cod verificacion')) {
        const correo = msg.body.split(' ')[2] || '';
        await client.sendMessage(msg.from, 'Verificando solicitud del código...');
        await client.sendMessage(CONTACTO+'@c.us', `Solicitud de código para: ${correo}`);

        const handler = async res => {
            if(res.from.includes(CONTACTO)){
                const match = res.body.match(/Código de verificación: (\d{6})/);
                if(match){
                    await client.sendMessage(msg.from, `Tu código es: ${match[1]}`);
                    client.removeListener('message', handler);
                }
            }
        };

        client.on('message', handler);
    }
});

client.initialize();
