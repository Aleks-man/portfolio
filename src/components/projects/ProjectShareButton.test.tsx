import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ProjectShareButton } from './ProjectShareButton'
import { englishContent } from '../../content/portfolio.en'

const labels = englishContent.projects.page

const navigatorDescriptors = Object.fromEntries(
  ['share', 'canShare', 'clipboard'].map((key) => [
    key,
    Object.getOwnPropertyDescriptor(navigator, key),
  ]),
)

afterEach(() => {
  vi.unstubAllGlobals()
  for (const [key, descriptor] of Object.entries(navigatorDescriptors)) {
    if (descriptor) Object.defineProperty(navigator, key, descriptor)
    else Reflect.deleteProperty(navigator, key)
  }
})

describe('ProjectShareButton', () => {
  function setupNativeShare() {
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: true }))
    const share = vi.fn()
    const copy = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'share', { configurable: true, value: share })
    Object.defineProperty(navigator, 'canShare', { configurable: true, value: () => true })
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: copy },
    })
    render(<ProjectShareButton title="Example" labels={labels} />)
    return { share, copy }
  }

  it('uses native sharing on touch devices', async () => {
    const { share, copy } = setupNativeShare()
    share.mockResolvedValue(undefined)
    fireEvent.click(screen.getByRole('button', { name: labels.shareAction }))
    await waitFor(() =>
      expect(share).toHaveBeenCalledWith({
        title: 'Example',
        text: `${labels.shareText} «Example»`,
        url: window.location.href,
      }),
    )
    expect(copy).not.toHaveBeenCalled()
  })

  it('does not copy the URL when the user cancels sharing', async () => {
    const { share, copy } = setupNativeShare()
    share.mockRejectedValue(new DOMException('Cancelled', 'AbortError'))
    fireEvent.click(screen.getByRole('button', { name: labels.shareAction }))
    await waitFor(() => expect(share).toHaveBeenCalled())
    expect(copy).not.toHaveBeenCalled()
    expect(screen.getByRole('button', { name: labels.shareAction })).toBeInTheDocument()
  })

  it('copies the URL if native sharing fails', async () => {
    const { share, copy } = setupNativeShare()
    share.mockRejectedValue(new Error('Unavailable'))
    fireEvent.click(screen.getByRole('button', { name: labels.shareAction }))
    expect(await screen.findByRole('button', { name: labels.shareCopied })).toBeInTheDocument()
    expect(copy).toHaveBeenCalledWith(window.location.href)
  })
})
