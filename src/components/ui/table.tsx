import React from "react";
import { cn } from "@/lib/utils";
import { ChevronUp, ChevronDown, ChevronsUpDown } from "lucide-react";

interface TableProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "striped" | "bordered";
  size?: "sm" | "md" | "lg";
}

interface TableHeaderProps {
  children: React.ReactNode;
  className?: string;
}

interface TableBodyProps {
  children: React.ReactNode;
  className?: string;
}

interface TableRowProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

interface TableCellProps {
  children: React.ReactNode;
  className?: string;
  align?: "left" | "center" | "right";
  width?: string;
}

interface TableHeadProps extends TableCellProps {
  sortable?: boolean;
  onSort?: () => void;
  sortDirection?: "asc" | "desc" | null;
}

const Table: React.FC<TableProps> = ({
  children,
  className,
  variant = "default",
  size = "md",
}) => {
  const variantStyles = {
    default: "border-collapse border border-gray-200 dark:border-gray-700",
    striped: "border-collapse",
    bordered: "border-collapse border-2 border-gray-300 dark:border-gray-600",
  };

  const sizeStyles = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table
          className={cn(
            "w-full",
            variantStyles[variant],
            sizeStyles[size],
            variant === "striped" &&
              "[&_tbody_tr:nth-child(odd)]:bg-gray-50 dark:[&_tbody_tr:nth-child(odd)]:bg-gray-700/50",
            className
          )}
        >
          {children}
        </table>
      </div>
    </div>
  );
};

const TableHeader: React.FC<TableHeaderProps> = ({ children, className }) => (
  <thead
    className={cn(
      "bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600",
      className
    )}
  >
    {children}
  </thead>
);

const TableBody: React.FC<TableBodyProps> = ({ children, className }) => (
  <tbody
    className={cn("divide-y divide-gray-200 dark:divide-gray-600", className)}
  >
    {children}
  </tbody>
);

const TableRow: React.FC<TableRowProps> = ({
  children,
  className,
  onClick,
  hoverable = false,
}) => (
  <tr
    className={cn(
      hoverable &&
        "hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200",
      onClick && "cursor-pointer",
      className
    )}
    onClick={onClick}
  >
    {children}
  </tr>
);

const TableCell: React.FC<TableCellProps> = ({
  children,
  className,
  align = "left",
  width,
}) => {
  const alignStyles = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  return (
    <td
      className={cn(
        "px-6 py-4 text-gray-900 dark:text-gray-100",
        alignStyles[align],
        className
      )}
      style={{ width }}
    >
      {children}
    </td>
  );
};

const TableHead: React.FC<TableHeadProps> = ({
  children,
  className,
  align = "left",
  width,
  sortable = false,
  onSort,
  sortDirection,
}) => {
  const alignStyles = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  const getSortIcon = () => {
    if (!sortable) return null;
    if (sortDirection === "asc") return <ChevronUp className="w-4 h-4" />;
    if (sortDirection === "desc") return <ChevronDown className="w-4 h-4" />;
    return <ChevronsUpDown className="w-4 h-4" />;
  };

  return (
    <th
      className={cn(
        "px-6 py-3 font-medium text-gray-700 dark:text-gray-300 text-sm uppercase tracking-wider",
        alignStyles[align],
        sortable &&
          "cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200",
        className
      )}
      style={{ width }}
      onClick={sortable ? onSort : undefined}
    >
      <div className="flex items-center gap-2">
        {children}
        {getSortIcon()}
      </div>
    </th>
  );
};

export { Table, TableHeader, TableBody, TableRow, TableCell, TableHead };
export default Table;
