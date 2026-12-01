"use client";

import { authClient } from "../../lib/auth-client";
import { Button } from "../../components/ui/button";
import type { UserRole, RoleTestResponse } from "../../types/auth";
import type { CreateMenuItemInput, MenuItemResponse, MenuItemsResponse, UpdateMenuItemInput,  DeleteMenuItemResponse } from "../../types/menu";

import { useState } from "react";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import {
    getAdminMenuItems,
    getAdminMenuItem,
    reviewMenuItem,
} from "../../lib/api/admin";

import type {
    AdminMenuItem,
    MenuReviewAction,
} from "../../types/menu";


export default function TestAuthPage() {
  const {data: session, isPending, error} = authClient.useSession();
  const [menuItemId, setMenuItemId] = useState<string>("");
  const [reviewItem, setReviewItem] =
    useState<AdminMenuItem | null>(null);

const [isTestingReview, setIsTestingReview] =
    useState<boolean>(false);

  if (isPending) {
    return <div>Loading session...</div>;
  }

  if (error) {
    return <div>Auth error: {error.message}</div>;
  }

  const testProtectedRoute = async () => {
  try {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
      console.error("Failed to retrieve JWT.");
      return;
    }

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/test-protected`,
      {
        headers: {
          Authorization: `Bearer ${data.token}`,
        },
      }
    );

    const result = await res.json();

    console.log("Status:", res.status);
    console.log("Response:", result);
  } catch (error) {
    console.error("Protected request failed:", error);
  }
};

const testRole = async (
  role: UserRole
): Promise<void> => {
  try {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
      console.error("Failed to retrieve JWT.");
      return;
    }

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/test-${role}`,
      {
        headers: {
          Authorization: `Bearer ${data.token}`,
        },
      }
    );

    const result: RoleTestResponse = await res.json();

    console.log(`${role} endpoint status:`, res.status);
    console.log("Response:", result);
  } catch (error: unknown) {
    console.error("Role test failed:", error);
  }
};

const testCreateMenuItem = async (): Promise<void> => {
    try {
        const { data, error } = await authClient.token();

        if (error || !data?.token) {
            console.error("Failed to retrieve JWT.");
            return;
        }

        const menuItem: CreateMenuItemInput = {
            itemName: "Classic Margherita",
            category: "Classic Pizzas",
            description:
                "Fresh mozzarella, tomato sauce and basil on a traditional pizza crust.",
            price: 650,
            location: "Chattogram",
            images: [
                "https://example.com/margherita.jpg",
            ],
        };

        const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/menu-items`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${data.token}`,
                },
                body: JSON.stringify(menuItem),
            }
        );

        const result: MenuItemResponse = await res.json();

        console.log("Status:", res.status);
        console.log("Response:", result);
    } catch (error: unknown) {
        console.error("Create menu item test failed:", error);
    }
};

const testGetMyMenuItems = async (): Promise<void> => {
    try {
        const { data, error } = await authClient.token();

        if (error || !data?.token) {
            console.error("Failed to retrieve JWT.");
            return;
        }

        const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/menu-items/my-items`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${data.token}`,
                },
            }
        );

        const result: MenuItemsResponse = await res.json();

        console.log("Status:", res.status);
        console.log("Response:", result);

        if (res.ok && result.success) {
            console.table(result.data);
        }

    } catch (error: unknown) {
        console.error("Get menu items test failed:", error);
    }
};

const testUpdateMenuItem = async (): Promise<void> => {
    try {
        if (!menuItemId.trim()) {
            console.error("Please provide a menu item ID.");
            return;
        }

        const { data, error } = await authClient.token();

        if (error || !data?.token) {
            console.error("Failed to retrieve JWT.");
            return;
        }

        const updatedData: UpdateMenuItemInput = {
            price: 750,
        };

        const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/menu-items/${menuItemId.trim()}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${data.token}`,
                },
                body: JSON.stringify(updatedData),
            }
        );

        const result: MenuItemResponse = await res.json();

        console.log("Status:", res.status);
        console.log("Response:", result);

    } catch (error: unknown) {
        console.error("Update menu item test failed:", error);
    }
};

const testDeleteMenuItem = async (): Promise<void> => {
    try {
        if (!menuItemId.trim()) {
            console.error("Please provide a menu item ID.");
            return;
        }

        const confirmed = window.confirm(
            "Delete this test menu item?"
        );

        if (!confirmed) {
            return;
        }

        const { data, error } = await authClient.token();

        if (error || !data?.token) {
            console.error("Failed to retrieve JWT.");
            return;
        }

        const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/menu-items/${menuItemId.trim()}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${data.token}`,
                },
            }
        );

        const result: DeleteMenuItemResponse =
            await res.json();

        console.log("Status:", res.status);
        console.log("Response:", result);

    } catch (error: unknown) {
        console.error("Delete menu item test failed:", error);
    }
};

const testGetAdminMenuItems =
    async (): Promise<void> => {
        try {
            const items = await getAdminMenuItems();

            console.log("All admin menu items:", items);

            console.table(
                items.map((item) => ({
                    id: item._id,
                    itemName: item.itemName,
                    vendorName:
                        item.vendor?.name ||
                        "Vendor unavailable",
                    businessName:
                        item.vendor?.businessName ||
                        "Not provided",
                    price: item.price,
                    status: item.status,
                }))
            );

        } catch (error: unknown) {
            console.error(
                error instanceof Error
                    ? error.message
                    : "Admin menu retrieval failed."
            );
        }
    };

    const testGetAdminMenuItem =
    async (): Promise<void> => {
        const id = menuItemId.trim();

        setReviewItem(null);

        if (!id) {
            console.error("Please provide a menu item ID.");
            return;
        }

        try {
            const item = await getAdminMenuItem(id);

            setReviewItem(item);

            console.log("Product for review:", item);
            console.log("Review timestamp:", item.updatedAt);

        } catch (error: unknown) {
            console.error(
                error instanceof Error
                    ? error.message
                    : "Failed to retrieve product."
            );
        }
    };

    const testReviewMenuItem = async (
    action: MenuReviewAction
): Promise<void> => {
    if (
        !reviewItem ||
        isTestingReview ||
        reviewItem._id !== menuItemId.trim()
    ) {
        console.error(
            "Retrieve the menu item before reviewing it."
        );
        return;
    }

    setIsTestingReview(true);

    try {
        const updatedItem = await reviewMenuItem(
            reviewItem._id,
            {
                action,
                expectedUpdatedAt:
                    reviewItem.updatedAt,
            }
        );

        setReviewItem(updatedItem);

        console.log(
            "Review completed successfully:",
            updatedItem
        );

        console.log(
            "New product status:",
            updatedItem.status
        );

    } catch (error: unknown) {
        console.error(
            error instanceof Error
                ? error.message
                : "Menu item review failed."
        );

    } finally {
        setIsTestingReview(false);
    }
};

  return (
    <div>
      <h1>Authentication Test</h1>

      {session ? (
        <p>Logged in as: {session.user.email}</p>
      ) : (
        <p>No user is currently logged in.</p>
      )}
      <Button onClick={testProtectedRoute}>
  Test Protected API
</Button>
<p>Role: {session?.user.role}</p>
<div className="flex flex-wrap gap-3">
  <Button
    variant="outline"
    onClick={() => testRole("admin")}
  >
    Test Admin API
  </Button>

  <Button
    variant="outline"
    onClick={() => testRole("vendor")}
  >
    Test Vendor API
  </Button>

  <Button
    variant="outline"
    onClick={() => testRole("customer")}
  >
    Test Customer API
  </Button>
  <Button
    variant="outline"
    onClick={testCreateMenuItem}
>
    Test Create Menu Item
</Button>
<Button
    variant="outline"
    onClick={testGetMyMenuItems}
>
    Test Get My Menu Items
</Button> 
</div>


<div className="mt-6 space-y-4 rounded-xl border p-4">
    <div className="space-y-2">
        <Label htmlFor="menuItemId">
            Menu Item ID
        </Label>

        <Input
            id="menuItemId"
            value={menuItemId}
            onChange={(e) =>
                setMenuItemId(e.target.value)
            }
            placeholder="Enter MongoDB menu item ID"
        />
    </div>

    <div className="flex flex-wrap gap-3">
        <Button
            variant="outline"
            onClick={testUpdateMenuItem}
            disabled={!menuItemId.trim()}
        >
            Test Update Menu Item
        </Button>

        <Button
            variant="destructive"
            onClick={testDeleteMenuItem}
            disabled={!menuItemId.trim()}
        >
            Test Delete Menu Item
        </Button>
    </div>
    <section className="space-y-4 rounded-2xl border bg-card p-5">

    <div>
        <h2 className="font-heading text-xl font-semibold">
            Admin Menu API Tests
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
            Test product retrieval, approval and rejection.
            Use the existing menu item ID input above.
        </p>
    </div>

    <div className="flex flex-wrap gap-2">

        <Button
            type="button"
            variant="outline"
            onClick={testGetAdminMenuItems}
        >
            Get All Menu Items
        </Button>

        <Button
            type="button"
            variant="outline"
            onClick={testGetAdminMenuItem}
            disabled={
                !menuItemId.trim() ||
                isTestingReview
            }
        >
            Get Menu Item Details
        </Button>

    </div>

    {reviewItem && (
        <div className="space-y-2 rounded-xl border bg-muted p-4 text-sm">

            <p className="font-semibold">
                {reviewItem.itemName}
            </p>

            <p className="text-muted-foreground">
                Vendor:{" "}
                {reviewItem.vendor?.name ||
                    "Vendor unavailable"}
            </p>

            <p className="capitalize">
                Status: {reviewItem.status}
            </p>

            <p className="break-all text-muted-foreground">
                Updated: {reviewItem.updatedAt}
            </p>

        </div>
    )}

    <div className="flex flex-wrap gap-2">

        <Button
            type="button"
            onClick={() =>
                testReviewMenuItem("approve")
            }
            disabled={
                !reviewItem ||
                reviewItem._id !== menuItemId.trim() ||
                isTestingReview
            }
        >
            {isTestingReview
                ? "Processing..."
                : "Approve Menu Item"}
        </Button>

        <Button
            type="button"
            variant="destructive"
            onClick={() =>
                testReviewMenuItem("reject")
            }
            disabled={
                !reviewItem ||
                reviewItem._id !== menuItemId.trim() ||
                isTestingReview
            }
        >
            {isTestingReview
                ? "Processing..."
                : "Reject Menu Item"}
        </Button>

    </div>

</section>
</div>
    </div>
  );
  
}