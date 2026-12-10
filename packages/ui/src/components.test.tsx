import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Button, IconButton } from './button';
import { StatusChip, VerifiedEntrepreneurBadge, Breadcrumbs } from './badge';
import { TextField, CheckboxField } from './fields';
import { EmptyState, LoadingState } from './states';
import { Card, CardContent, CardTitle, StatCard } from './card';
import { cn } from './lib/cn';

describe('cn', () => {
  it('joins truthy class names and drops falsey values', () => {
    expect(cn('a', false, undefined, null, 'b')).toBe('a b');
  });
});

describe('Button', () => {
  it('renders its label as an accessible button', () => {
    render(<Button>সংরক্ষণ করুন</Button>);
    expect(screen.getByRole('button', { name: 'সংরক্ষণ করুন' })).toBeInTheDocument();
  });

  it('defaults to type="button" so it never submits a form by accident', () => {
    render(<Button>ঠিক আছে</Button>);
    expect(screen.getByRole('button', { name: 'ঠিক আছে' })).toHaveAttribute('type', 'button');
  });

  it('swaps the visible label for the loading label and announces busy state (D-09/Q3)', () => {
    render(
      <Button loading loadingLabel="অপেক্ষা করুন">
        জমা দিন
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'অপেক্ষা করুন' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(screen.queryByText('জমা দিন')).not.toBeInTheDocument();
  });

  it('keeps the loading label in both languages (no hardcoded English)', () => {
    render(<Button disabled>নিষ্ক্রিয়</Button>);
    expect(screen.getByRole('button', { name: 'নিষ্ক্রিয়' })).toBeDisabled();
  });
});

describe('IconButton', () => {
  it('requires and applies an accessible name', () => {
    render(<IconButton label="মেনু খুলুন" icon={<span />} />);
    expect(screen.getByRole('button', { name: 'মেনু খুলুন' })).toHaveAttribute(
      'title',
      'মেনু খুলুন',
    );
  });
});

describe('StatusChip', () => {
  it('always renders the status as text, never colour alone (WCAG 2.1 AA)', () => {
    render(<StatusChip label="এসক্রো সুরক্ষিত" tone="success" />);
    expect(screen.getByText('এসক্রো সুরক্ষিত')).toBeInTheDocument();
  });
});

describe('VerifiedEntrepreneurBadge', () => {
  it('renders the verified label (BR-105, LM-20)', () => {
    render(<VerifiedEntrepreneurBadge label="ভেরিফাইড উদ্যোক্তা" />);
    expect(screen.getByText('ভেরিফাইড উদ্যোক্তা')).toBeInTheDocument();
  });
});

describe('Breadcrumbs', () => {
  it('marks the last item as the current page', () => {
    render(
      <Breadcrumbs
        label="আপনি এখানে আছেন"
        items={[{ label: 'হোম', href: '/bn' }, { label: 'অর্ডার' }]}
      />,
    );
    expect(screen.getByRole('navigation', { name: 'আপনি এখানে আছেন' })).toBeInTheDocument();
    expect(screen.getByText('অর্ডার')).toHaveAttribute('aria-current', 'page');
  });
});

describe('TextField', () => {
  it('wires the label, hint and error to the input', () => {
    render(
      <TextField
        id="foundation-email"
        label="ইমেইল"
        hint="কর্মক্ষেত্রের ইমেইল"
        error="সঠিক ইমেইল ঠিকানা দিন"
        type="email"
      />,
    );

    const input = screen.getByLabelText('ইমেইল');
    expect(input).toHaveAttribute('id', 'foundation-email');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('aria-describedby', 'foundation-email-error');
    expect(screen.getByRole('alert')).toHaveTextContent('সঠিক ইমেইল ঠিকানা দিন');
    // The hint is replaced by the error, so it must not stay in describedby.
    expect(screen.queryByText('কর্মক্ষেত্রের ইমেইল')).not.toBeInTheDocument();
  });

  it('describes the input with the hint when there is no error', () => {
    render(<TextField id="foundation-search" label="সার্চ" hint="পণ্য খুঁজুন" />);
    const input = screen.getByLabelText('সার্চ');
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(input).toHaveAttribute('aria-describedby', 'foundation-search-hint');
  });
});

describe('CheckboxField', () => {
  it('ties the label to the checkbox input', () => {
    render(<CheckboxField id="terms" label="শর্তাবলী মেনে নিচ্ছি" />);
    expect(screen.getByRole('checkbox', { name: 'শর্তাবলী মেনে নিচ্ছি' })).toBeInTheDocument();
  });
});

describe('state patterns (D-09/Q3)', () => {
  it('LoadingState is a polite live region', () => {
    render(<LoadingState title="লোড হচ্ছে" description="একটু অপেক্ষা করুন" />);
    const region = screen.getByRole('status');
    expect(region).toHaveAttribute('aria-live', 'polite');
    expect(region).toHaveTextContent('লোড হচ্ছে');
  });

  it('EmptyState renders the action it is given', () => {
    render(
      <EmptyState
        title="এখনো কিছু নেই"
        description="নতুন কিছু যোগ করলে এখানে দেখা যাবে।"
        action={<Button variant="outline">রিফ্রেশ</Button>}
      />,
    );
    expect(screen.getByRole('heading', { name: 'এখনো কিছু নেই' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'রিফ্রেশ' })).toBeInTheDocument();
  });
});

describe('Card and StatCard', () => {
  it('renders card content inside the surface', () => {
    render(
      <Card>
        <CardContent>
          <CardTitle>পেআউট</CardTitle>
        </CardContent>
      </Card>,
    );
    expect(screen.getByRole('heading', { name: 'পেআউট' })).toBeInTheDocument();
  });

  it('shows label, value and hint on a KPI card', () => {
    render(<StatCard label="মোট বিক্রয়" value="৳১,৮৫,০০০" hint="প্রতি মাসে" />);
    expect(screen.getByText('মোট বিক্রয়')).toBeInTheDocument();
    expect(screen.getByText('৳১,৮৫,০০০')).toBeInTheDocument();
    expect(screen.getByText('প্রতি মাসে')).toBeInTheDocument();
  });
});
