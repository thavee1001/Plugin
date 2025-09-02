const { bot, lang } = require('../lib/')

bot(
  {
    pattern: 'getpp ?(.*)',
    desc: 'Get profile picture of current chat',
    type: 'info',
  },
  async (message) => {
    try {
      const jid = message.isGroup ? message.jid : message.sender

      const profilePicUrl = await message.client.profilePictureUrl(jid, 'image')

      if (!profilePicUrl) {
        return await message.send('⚠️ Profile picture not found.')
      }

      // Download the image from the URL
      const axios = require('axios')
      const response = await axios.get(profilePicUrl, { responseType: 'arraybuffer' })

      await message.send(
        Buffer.from(response.data),
        { mimetype: 'image/jpeg' },
        'Here is the profile picture!'
      )
    } catch (error) {
      console.error(error)
      return await message.send('❌ Error fetching profile picture.')
    }
  }
)
