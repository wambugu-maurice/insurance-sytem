

export default function generateOrganizationCode() {
  const randomArray = new Uint8Array(4)

  window.crypto.getRandomValues(randomArray)

  const code = Array.from(randomArray).map((byte)=> byte.toString(16)
                .padStart(2,"0")).join("").toUpperCase()
    return `ORG-${code}`
}

