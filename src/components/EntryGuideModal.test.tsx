import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { COUNTRIES } from '../config';
import { EntryGuideModal } from './EntryGuideModal';

/**
 * 입국 안내는 틀리면 공항에서 바로 곤란해집니다.
 * 꼭 있어야 할 안내가 화면을 고치다 빠지지 않게 지킵니다.
 */
const openGuide = (id: 'ph' | 'vn') => {
  const country = COUNTRIES.find((c) => c.id === id);
  if (!country) throw new Error(`화면에 내보내지 않는 나라: ${id}`);
  const onClose = vi.fn();
  render(<EntryGuideModal country={country} onClose={onClose} />);
  return onClose;
};

describe('입국심사 및 필수 서류 가이드', () => {
  it('제목과 닫기 단추가 있고, 폰보다 긴 내용은 창 안에서 스크롤된다', async () => {
    const onClose = openGuide('vn');
    const dialog = screen.getByRole('dialog', { name: '입국심사 및 필수 서류 가이드' });
    // 이 두 가지가 없으면 폰에서 위쪽 나라 단추와 아래쪽 내용이 화면 밖으로 잘립니다.
    expect(dialog).toHaveClass('overflow-y-auto', 'max-h-[90dvh]');
    expect(within(dialog).getByRole('heading', { level: 2 })).toHaveTextContent('입국심사');
    await userEvent.click(within(dialog).getByRole('button', { name: '입국서류 가이드 닫기' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('베트남: 온라인 사전 입국신고를 공식 주소로 안내한다', () => {
    openGuide('vn');
    expect(screen.getByRole('heading', { name: /온라인 사전 입국신고/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /온라인 입국신고 공식 사이트/ })).toHaveAttribute(
      'href',
      'https://prearrival.immigration.gov.vn'
    );
    // 「신고서를 쓰지 않는다」로 읽히던 옛 문장이 되살아나지 않을 것
    expect(document.body).not.toHaveTextContent('작성하지 않습니다');
  });

  it('베트남: 전자담배를 가져가지 말라고 알린다', () => {
    openGuide('vn');
    expect(screen.getByRole('heading', { name: /전자담배 반입 금지/ })).toBeInTheDocument();
  });

  it('필리핀: e-Travel 을 공식 주소로 안내한다', () => {
    openGuide('ph');
    expect(screen.getByRole('link', { name: /e-Travel 공식 등록/ })).toHaveAttribute(
      'href',
      'https://etravel.gov.ph'
    );
  });
});
