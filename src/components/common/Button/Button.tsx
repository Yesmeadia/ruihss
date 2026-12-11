import Link from "next/link";
import type { ReactNode, ButtonHTMLAttributes } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import "./Button.scss";

type ButtonVariant = "primary" | "secondary" | "outline" | "outline-light" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  withArrow?: boolean;
  className?: string;
}

type ButtonAsLink = BaseProps & {
  href: string;
  external?: boolean;
};

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    withArrow = false,
    className,
  } = props;

  const classes = cn(
    "ui-button",
    `ui-button--${variant}`,
    `ui-button--${size}`,
    className
  );

  const content = (
    <>
      <span className="ui-button__label">{children}</span>
      {withArrow && (
        <ArrowRight className="ui-button__arrow" size={16} aria-hidden="true" />
      )}
    </>
  );

  if ("href" in props && props.href) {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={props.href} className={classes}>
        {content}
      </Link>
    );
  }

  const {
    variant: _v,
    size: _s,
    withArrow: _a,
    className: _c,
    children: _ch,
    ...buttonProps
  } = props as ButtonAsButton;
  void _v;
  void _s;
  void _a;
  void _c;
  void _ch;

  return (
    <button className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
