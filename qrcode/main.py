import segno

qrcode = segno.make("e-mevo.com.br/Y7WANL4/atestado-medico")
qrcode.save("qrcode.png", scale=5)