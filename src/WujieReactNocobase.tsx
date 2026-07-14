import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import WujieReact from 'wujie-react'
import { NOCOBASE_APP_NAME, NOCOBASE_PAGES } from './config/nocobasePages'

const credentialsFetch = (url: RequestInfo | URL, options?: RequestInit) =>
  fetch(url, { ...options, credentials: 'include' })

const token =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsInRlbXAiOnRydWUsImlhdCI6MTc4Mzk0NDMwMCwic2lnbkluVGltZSI6MTc4Mzk0NDMwMDI4NywiZXhwIjoxNzg0MDMwNzAwLCJqdGkiOiIyOTk4NmNhNS00YjFmLTRhOTktYmY4Ni04NDY3ZTcyZWIyNjUifQ.jgBLXs9Yl5nXb0LAG2L6ib9pJXyFyprnRu-yK1ymGaU'

const withToken = (url: string) => `${url}?token=${token}`

const defaultUrl = "http://localhost:13000/embed";

WujieReact.setupApp({
  name: NOCOBASE_APP_NAME,
  url: defaultUrl,
  fetch: credentialsFetch,
  attrs: { src: `${window.location.origin}/empty.html` },
})

export default function WujieReactNocobase() {
  const { pathname } = useLocation()
  const page = NOCOBASE_PAGES.find((item) => item.path === pathname) ?? NOCOBASE_PAGES[0]
  const embedPath = new URL(page.url).pathname
  const [initialUrl] = useState(() => withToken(page.url))
  const activeEmbedPathRef = useRef(embedPath)

  useEffect(() => {
    if (activeEmbedPathRef.current === embedPath) return

    WujieReact.bus.$emit('wujie:embed-navigate', embedPath)
    activeEmbedPathRef.current = embedPath
  }, [embedPath])

  const wujieProps = {
    width: '100%',
    height: '100%',
    name: NOCOBASE_APP_NAME,
    url: initialUrl,
    fetch: credentialsFetch,
    attrs: { src: `${window.location.origin}/empty.html` },
  }

  return <WujieReact {...wujieProps} />
}
