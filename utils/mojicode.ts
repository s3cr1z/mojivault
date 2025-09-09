const EMOJI_SET = [
  "😀", "😃", "😄", "😁", "😆", "😅", "🤣", "😂", "🙂", "🙃",
  "😉", "😊", "😇", "🥰", "😍", "🤩", "😘", "😗", "😚", "😙",
  "😋", "😛", "😜", "🤪", "😝", "🤑", "🤗", "🤭", "🤫", "🤔",
  "🤐", "🤨", "😐", "😑", "😶", "😏", "😒", "🙄", "😬", "🤥",
  "😌", "😔", "😪", "🤤", "😴", "😷", "🤒", "🤕", "🤢", "🤮",
  "🤧", "🥵", "🥶", "🥴", "😵", "🤯", "🤠", "🥳", "😎", "🤓",
  "🧐", "😕", "😟", "🙁", "😮", "😯", "😲", "😳", "🥺", "😦",
  "😧", "😨", "😰", "😥", "😢", "😭", "😱", "😖", "😣", "😞",
  "😓", "😩", "😫", "🥱", "😤", "😡", "😠", "🤬", "😈", "👿",
  "💀", "☠️", "💩", "🤡", "👹", "👺", "👻", "👽", "👾", "🤖",
  "🎃", "😺", "😸", "😹", "😻", "😼", "😽", "🙀", "😿", "😾",
  "🙈", "🙉", "🙊", "💋", "💌", "💘", "💝", "💖", "💗", "💓",
  "💞", "💕", "💟", "❣️", "💔", "❤️", "🧡", "💛", "💚", "💙",
  "💜", "🤎", "🖤", "🤍", "💯", "💢", "💥", "💫", "💦", "💨",
  "🕳️", "💣", "💬", "👁️", "💭", "💤", "👋", "🤚", "🖐️", "✋",
  "🖖", "👌", "🤏", "✌️", "🤞", "🤟", "🤘", "🤙", "👈", "👉",
  "👆", "🖕", "👇", "☝️", "👍", "👎", "✊", "👊", "🤛", "🤜",
  "👏", "🙌", "👐", "🤲", "🤝", "🙏", "✍️", "💅", "🤳", "💪",
  "🦾", "🦿", "🦵", "🦶", "👂", "🦻", "👃", "🧠", "🦷", "🦴",
  "👀", "👁️", "👅", "👄", "👶", "🧒", "👦", "👧", "🧑", "👱",
  "👨", "🧔", "👩", "🧓", "👴", "👵", "🙍", "🙎", "🙅", "🙆",
  "💁", "🙋", "🧏", "🙇", "🤦", "🤷", "👮", "🕵️", "💂", "👷",
  "🤴", "👸", "👳", "👲", "🧕", "🤵", "👰", "🤰", "🤱", "👼",
  "🎅", "🤶", "🦸", "🦹", "🧙", "🧚", "🧛", "🧜", "🧝", "🧞",
  "🧟", "🧖", "💆", "💇", "🚶", "🧍", "🧎", "🏃", "💃", "🕺",
  "🕴️", "👯", "🧗", "🤺", "🏇", "⛷️", "🏂", "🏌️", "🏄", "🚣"
];

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

export function encryptToEmoji(text: string, superKey: string): string {
  const keyHash = hashString(superKey);
  let result = "";
  
  for (let i = 0; i < text.length; i++) {
    const charCode = text.charCodeAt(i);
    const shifted = (charCode + keyHash + i * 7) % EMOJI_SET.length;
    const emojiIndex = Math.abs(shifted + (keyHash * (i + 1))) % EMOJI_SET.length;
    result += EMOJI_SET[emojiIndex];
  }
  
  return result;
}

export function decryptFromEmoji(emojiText: string, superKey: string): string {
  const keyHash = hashString(superKey);
  let result = "";
  
  const emojiArray = Array.from(emojiText);
  
  for (let i = 0; i < emojiArray.length; i++) {
    const emoji = emojiArray[i];
    const emojiIndex = EMOJI_SET.indexOf(emoji);
    
    if (emojiIndex === -1) continue;
    
    for (let charCode = 0; charCode < 256; charCode++) {
      const shifted = (charCode + keyHash + i * 7) % EMOJI_SET.length;
      const testIndex = Math.abs(shifted + (keyHash * (i + 1))) % EMOJI_SET.length;
      
      if (testIndex === emojiIndex) {
        result += String.fromCharCode(charCode);
        break;
      }
    }
  }
  
  return result;
}